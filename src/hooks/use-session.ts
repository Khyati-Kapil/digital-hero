"use client"

import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase'

export function useSession() {
  return useQuery({
    queryKey: ['session'],
    queryFn: async () => {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      return session
    },
    staleTime: 30 * 1000,
  })
}

