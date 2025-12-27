import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth"; // এখন lib থেকে ইমপোর্ট করছি

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };