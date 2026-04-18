import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient, isSupabaseConfigured } from '@/lib/supabase'

type SignupPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

function resolveErrorMessage(code: string | undefined, reason?: string): string | null {
  if (!code) return null
  if (code === 'config') {
    return 'Signup is not configured yet. Please set Supabase URL and anon key in .env.local.'
  }
  if (code === 'invalid') {
    return 'Please enter a valid name, email, and password (minimum 8 characters).'
  }
  if (code === 'signup') {
    const lowered = (reason ?? '').toLowerCase()
    if (lowered.includes('already registered') || lowered.includes('already been registered')) {
      return 'This email is already registered. Try signing in instead.'
    }
    if (lowered.includes('password') && lowered.includes('weak')) {
      return 'Password is too weak. Use at least 8 characters with a mix of letters and numbers.'
    }
    if (reason && reason.trim()) {
      return reason
    }
    return 'Could not create account. Try a different email or try again in a moment.'
  }
  return null
}

export default async function Signup({ searchParams }: SignupPageProps) {
  const resolved = searchParams ? await searchParams : undefined
  const errorCode = typeof resolved?.error === 'string' ? resolved.error : undefined
  const errorReason = typeof resolved?.reason === 'string' ? resolved.reason : undefined
  const errorMessage = resolveErrorMessage(errorCode, errorReason)

  async function handleSubmit(formData: FormData) {
    'use server'

    if (!isSupabaseConfigured()) {
      redirect('/auth/signup?error=config')
    }

    const supabase = createClient()
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')
    const name = String(formData.get('name') ?? '')

    if (!name.trim() || !email.includes('@') || password.length < 8) {
      redirect('/auth/signup?error=invalid')
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    })

    if (error) {
      const params = new URLSearchParams({
        error: 'signup',
        reason: error.message,
      })
      redirect(`/auth/signup?${params.toString()}`)
    }

    if (data.user) {
      redirect('/subscriber')
    }

    redirect('/auth/login')
  }

  return (
    <div className="shell min-h-screen pt-16 flex items-center justify-center">
      <div className="panel w-full max-w-md p-8">
        <h1 className="text-3xl font-heading mb-6 text-center">Sign Up</h1>
        {errorMessage ? (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : null}
        <form action={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="text-xs uppercase tracking-wide text-muted block mb-1">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="text-xs uppercase tracking-wide text-muted block mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="text-xs uppercase tracking-wide text-muted block mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
              required
              minLength={8}
            />
          </div>
          <button type="submit" className="cta-button w-full">
            Create Account
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          Have account? <Link href="/auth/login" className="font-semibold hover:text-accent">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
