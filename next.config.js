const isProd = process.env.NODE_ENV === 'production';

// CSP só em produção (o modo dev precisa de eval para o hot reload). 'unsafe-inline' em script
// ainda é necessário para o Next hidratar sem nonce; o resto fecha embed, base, form e objetos.
// ponytail: CSP com nonce exige proxy.ts — trocar quando valer o esforço.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(isProd ? [{ key: 'Content-Security-Policy', value: csp }] : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // a página de glossário lê docs/curso-*.md; garante os arquivos no pacote de qualquer rota que o use
  outputFileTracingIncludes: {
    '/cursos/[course]': ['./docs/curso-*.md'],
    '/cursos/[course]/glossario': ['./docs/curso-*.md'],
  },
  async redirects() {
    return [{ source: '/admin-login', destination: '/login', permanent: true }];
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};

module.exports = nextConfig;
