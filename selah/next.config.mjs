import nextEnv from '@next/env';

nextEnv.loadEnvConfig(process.cwd());

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    // Sign-in buttons appear only once accounts can really work.
    NEXT_PUBLIC_ACCOUNTS: process.env.MONGODB_URI && process.env.BETTER_AUTH_SECRET ? '1' : '',
    NEXT_PUBLIC_GOOGLE: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? '1' : '',
    NEXT_PUBLIC_AI: process.env.ANTHROPIC_API_KEY ? '1' : '',
  },
  experimental: {
    // Ship the Bible text with the server code on hosts such as Vercel.
    outputFileTracingIncludes: { '/**/*': ['./bible/**/*'], '/api/media/[id]': ['./media/**/*'] },
  },
};
export default nextConfig;
