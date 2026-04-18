import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient, isSupabaseConfigured } from '@/lib/supabase'

type LoginPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

function resolveErrorMessage(code: string | undefined): string | null {
  if (!code) return null
  if (code === 'config') {
    return 'Login is not configured yet. Please set Supabase URL and anon key in .env.local.'
  }
  if (code === 'invalid') {
    return 'Please enter a valid email and password.'
  }
  if (code === 'auth') {
    return 'Invalid credentials. Please check your email and password.'
  }
  return null
}

export default async function Login({ searchParams }: LoginPageProps) {
  const resolved = searchParams ? await searchParams : undefined
  const redirectedFrom = typeof resolved?.redirectedFrom === 'string' ? resolved.redirectedFrom : '/subscriber'
  const errorCode = typeof resolved?.error === 'string' ? resolved.error : undefined
  const errorMessage = resolveErrorMessage(errorCode)

  async function handleSubmit(formData: FormData) {
    'use server'

    if (!isSupabaseConfigured()) {
      redirect('/auth/login?error=config')
    }

    const supabase = createClient()
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')
    const nextPath = String(formData.get('redirectedFrom') ?? '/subscriber')

    if (!email.includes('@') || password.length < 1) {
      redirect('/auth/login?error=invalid')
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      redirect('/auth/login?error=auth')
    }
    redirect(nextPath)
  }

  return (
    <div className="shell min-h-screen pt-16 flex items-center justify-center">
      <div className="panel w-full max-w-md p-8">
        <h1 className="text-3xl font-heading mb-6 text-center">Login</h1>
        {errorMessage ? (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : null}
        <form action={handleSubmit} className="space-y-4">
          <input type="hidden" name="redirectedFrom" value={redirectedFrom} />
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
            />
          </div>
          <button type="submit" className="cta-button w-full">
            Sign In
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          No account? <Link href="/auth/signup" className="font-semibold hover:text-accent">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
