import { createClient as createSupabaseClient } from '@supabase/supabase-js'

function readSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

  const hasPlaceholders =
    url.includes('your_supabase') || anonKey.includes('your_supabase')

  const isValidUrl = (() => {
    try {
      const parsed = new URL(url)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
    } catch {
      return false
    }
  })()

  return {
    url,
    anonKey,
    configured: Boolean(url && anonKey && isValidUrl && !hasPlaceholders),
  }
}

export function isSupabaseConfigured(): boolean {
  return readSupabaseEnv().configured
}

export const createClient = () => {
  const { url, anonKey, configured } = readSupabaseEnv()
  if (!configured) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local',
    )
  }
  return createSupabaseClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}

export const createBrowserSupabaseClient = () => {
  const { url, anonKey, configured } = readSupabaseEnv()
  if (!configured) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local',
    )
  }
  return createSupabaseClient(url, anonKey)
}
