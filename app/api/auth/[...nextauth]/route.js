// apps/web/app/api/auth/[...nextauth]/route.ts
import NextAuth from 'next-auth';
import { authOptions } from './auth-options'; 

export const runtime = 'nodejs';  
const handler = NextAuth(authOptions);
console.log(process.env)
export { handler as GET, handler as POST };
