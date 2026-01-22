import { NextResponse, type MiddlewareConfig, type NextRequest } from "next/server"

const publicRoutes = [
  {path: '/login', whenAuthenticated: 'redirect'},
  {path: '/register', whenAuthenticated: 'redirect'},
  {path: '/customize', whenAuthenticated: 'redirect'},
  {path: '/', whenAuthenticated: 'next'},
] as const

const REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE = '/login'

export function proxy(request: NextRequest){
  console.log('Middleware executado para o caminho:', request.nextUrl.pathname)
  const path = request.nextUrl.pathname
  const publicRoute = publicRoutes.find(route => route.path === path)
  const authToken = request.cookies.get('shopify_customer_token')

  if (!authToken && publicRoute) {
    return NextResponse.next()
  }

  if (!authToken && !publicRoute) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE
    return NextResponse.redirect(redirectUrl)
  }

  if (authToken && publicRoute && publicRoute.whenAuthenticated === 'redirect') {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = '/'
    return NextResponse.redirect(redirectUrl)
  }
  
  if ( authToken && publicRoute) {
    //bom lugar pra verificar a expiração do token futuramente

    return NextResponse.next()
  }
  return NextResponse.next()

}

export const config: MiddlewareConfig = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:glb|gltf|png|jpg|jpeg|webp|svg)).*)',
  ]
}