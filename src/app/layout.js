'use client'

import './globals.css'
import Header from '@/components/common/Header'
import Sidebar from '@/components/common/Sidebar'
import QueryProvider from '@/components/providers/QueryProvider';


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar />
          <div className="flex-1 lg:ml-68 ml-0">
            <main>
              <QueryProvider>
                {children}
              </QueryProvider>
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
