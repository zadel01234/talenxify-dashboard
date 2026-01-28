import React from 'react'
import { Search, Bell, Mail } from 'lucide-react';
import Image from "next/image";



const Header = () => {
  return (
      <header className="bg-white shadow-md fixed w-full top-0 z-50">
            <div className="flex items-center justify-between px-6 py-2">
                {/* Logo */}
                <div className="flex items-center">
                    <Image
                        src="/logo.png"
                        alt="Talenxify Logo"
                        width={100}
                        height={32}
                        priority
                        className="h-7 w-auto"
                    />
                </div>

                {/* Search Bar */}
                <div className="flex-1 max-w-xl mx-8">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full px-4 py-1 pr-10 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:bg-white"
                        />
                        <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                </div>

                {/* Right Side - Notifications and Profile */}
                <div className="flex items-center gap-4">
                    {/* Notification Icon */}
                    <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                        <Mail className="w-6 h-6 text-blue-600" />
                        <span className="absolute top-1 right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full font-semibold">
                            4
                        </span>
                    </button>

                    {/* Bell Icon (black) */}
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Bell className="w-6 h-6 text-gray-800" />
                    </button>

                    {/* Profile */}
                    <div className="flex items-center gap-3">
                        <img
                            src="./talent.jpg"
                            alt="Profile"
                            className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="text-left">
                            <div className="text-sm font-semibold text-gray-800">Favour</div>
                            <div className="text-xs text-gray-500">UI/UX Design</div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
  )
}

export default Header
