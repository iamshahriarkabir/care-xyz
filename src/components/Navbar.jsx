"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./ModeToggle";
import { User, LogOut, LayoutDashboard } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          Care.xyz
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition">Home</Link>
          <Link href="/services" className="text-sm font-medium hover:text-primary transition">Services</Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition">About Us</Link>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <ModeToggle />

          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                   {session.user?.image ? (
                     <img src={session.user.image} alt="User" className="rounded-full" />
                   ) : (
                     <User className="h-5 w-5" />
                   )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p className="text-sm font-medium">{session.user?.name}</p>
                  <p className="text-xs text-muted-foreground">{session.user?.email}</p>
                  {/* রোল দেখানোর জন্য ব্যাজ */}
                  <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full mt-1 inline-block uppercase font-bold">
                    {session.user?.role}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                {/* লজিক: এডমিন হলে ড্যাশবোর্ড, ইউজার হলে মাই বুকিং */}
                {session.user?.role === "admin" ? (
                  // এডমিনদের জন্য শুধু ড্যাশবোর্ড
                  <DropdownMenuItem asChild>
                    <Link href="/admin/dashboard" className="cursor-pointer font-semibold text-blue-600">
                      <LayoutDashboard className="mr-2 h-4 w-4" /> Admin Dashboard
                    </Link>
                  </DropdownMenuItem>
                ) : (
                  // সাধারণ ইউজারদের জন্য শুধু মাই বুকিং
                  <DropdownMenuItem asChild>
                    <Link href="/my-bookings" className="cursor-pointer">My Bookings</Link>
                  </DropdownMenuItem>
                )}
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={() => signOut()} className="text-red-500 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button>Login</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}