'use client';

import { Bell, Search, Settings } from 'lucide-react';
import { useState } from 'react';

export default function Header({ userName = 'User' }) {
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left: Greeting */}
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Hi, <span className="text-primary">{userName}</span>{' '}
                            <span className="inline-block animate-wave">👋</span>
                        </h1>
                        <p className="text-sm text-gray-600">
                            Let's land your next big opportunity.
                        </p>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2">
                        {/* Search */}
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Search"
                        >
                            <Search className="w-5 h-5 text-gray-600" />
                        </button>

                        {/* Notifications */}
                        <button
                            className="relative p-2.5 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Notifications"
                        >
                            <Bell className="w-5 h-5 text-gray-600" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                        </button>

                        {/* Settings */}
                        <button
                            className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Settings"
                        >
                            <Settings className="w-5 h-5 text-gray-600" />
                        </button>

                        {/* Avatar */}
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm ml-2">
                            {userName.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                {searchOpen && (
                    <div className="mt-4">
                        <input
                            type="text"
                            placeholder="Search applications, companies..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            autoFocus
                        />
                    </div>
                )}
            </div>
        </header>
    );
}