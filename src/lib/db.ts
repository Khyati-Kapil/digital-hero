import { createClient } from '@/lib/supabase'
import type { ScoreEntry, Charity, SubscriberProfile, WinnerRecord, PrizePools } from '@/lib/types'
import { calculatePrizePools, sortScoresDesc } from '@/lib/logic'

// Server-side DB queries

export async function getUserScores(userId: string): Promise<ScoreEntry[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('user_scores')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false })
    .limit(5)

  if (error) throw error
  return data || []
}

export async function upsertUserScore(userId: string, score: Omit<ScoreEntry, 'id'>): Promise<ScoreEntry[]> {
  const supabase = createClient()
  const { data: existing, error } = await supabase
    .from('user_scores')
    .select('id')
    .eq('user_id', userId)
    .eq('date', score.date)
    .single()

  if (error && error.code !== 'PGRST116') throw error // not found ok

  if (existing) {
    // Update
    const { error } = await supabase
      .from('user_scores')
      .update({ stablefordScore: score.stablefordScore })
      .eq('id', existing.id)
      .select()
      .single()
    if (error) throw error
    const scores = await getUserScores(userId)
    return sortScoresDesc(scores)
  } else {
    // Insert
    const { error } = await supabase
      .from('user_scores')
      .insert({ user_id: userId, date: score.date, stablefordScore: score.stablefordScore })
      .select()
      .single()
    if (error) throw error
    const scores = await getUserScores(userId)
    return scores.slice(0, 5)
  }
}

export async function deleteUserScore(userId: string, scoreId: string) {
  const supabase = createClient()
  const { error } = await supabase
    .from('user_scores')
    .delete()
    .eq('id', scoreId)
    .eq('user_id', userId)
  if (error) throw error
}

export async function getProfile(userId: string): Promise<SubscriberProfile | null> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}

export async function getCharities(): Promise<Charity[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('charities')
    .select('*')
    .order('featured', { ascending: false })
  if (error) throw error
  return data || []
}

export async function getPrizePools(activeSubscribers: number, rolloverTier5 = 0): Promise<PrizePools> {
  return calculatePrizePools(activeSubscribers, 30, rolloverTier5)
}

export async function getUserWinners(userId: string): Promise<WinnerRecord[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('draw_winners')
    .select('*')
    .eq('user_id', userId)
  if (error) throw error
  return data || []
}

// Admin queries
export async function listProfiles() {
  const supabase = createClient()
  return supabase.from('profiles').select('*')
}

export async function listDraws() {
  const supabase = createClient()
  return supabase.from('monthly_draws').select('*').order('month', { ascending: false })
}

export async function listWinners() {
  const supabase = createClient()
  return supabase.from('draw_winners').select(`
    *,
    profiles (name, email),
    monthly_draws (month)
  `)
}
