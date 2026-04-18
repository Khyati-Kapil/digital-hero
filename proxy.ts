import { NextResponse, type NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Placeholder proxy hook; authentication checks can be layered here once
  // Supabase edge-safe session handling is finalized.
  void request
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/subscriber/:path*'],
}
