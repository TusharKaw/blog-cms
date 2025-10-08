"use client"
import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "./theme-toggle"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Business", href: "#" },
    { name: "Technology", href: "#" },
    { name: "Markets", href: "#" },
    { name: "Opinion", href: "#" },
    { name: "Admin", href: "/admin" }
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Top Bar */}
      <div className="bg-black text-white text-xs py-1">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>U.S. Edition</span>
            <span>•</span>
            <span className="font-medium">Mon, Oct 07, 2024</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="hover:underline">Subscribe</button>
            <span>•</span>
            <button className="hover:underline">Sign In</button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <span className="text-3xl font-bold text-red-600">FORBES</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className={`text-sm font-medium hover:text-red-600 transition-colors ${
                  item.name === 'Home' ? 'text-red-600' : 'text-gray-800'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
