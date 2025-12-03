'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

type SidebarProps = {
  isSidebarOpen?: boolean
  setIsSidebarOpen?: (v: boolean) => void
}

export default function Sidebar({ isSidebarOpen: externalIsSidebarOpen, setIsSidebarOpen: externalSetIsSidebarOpen }: SidebarProps) {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // internal fallback state if parent doesn't control the sidebar
  const [internalSidebarOpen, setInternalSidebarOpen] = useState(false)
  const isSidebarOpen = typeof externalIsSidebarOpen === 'boolean' ? externalIsSidebarOpen : internalSidebarOpen
  const setIsSidebarOpen = externalSetIsSidebarOpen ?? setInternalSidebarOpen

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024
      setIsMobile(mobile)
      if (mobile) setIsSidebarOpen(false)
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // Mencegah scroll ketika sidebar/menu terbuka
  useEffect(() => {
    if (isMobileMenuOpen || (!isMobile && isSidebarOpen)) {
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = '0px'
    } else {
      document.body.style.overflow = 'unset'
      document.body.style.paddingRight = '0px'
    }

    return () => {
      document.body.style.overflow = 'unset'
      document.body.style.paddingRight = '0px'
    }
  }, [isMobileMenuOpen, isSidebarOpen, isMobile])

  // PERBAIKAN PATH: Gunakan route URL yang benar
  const menuItems = [
    { href: '/', label: 'Dashboard' }, 
    { href: '/profile', label: 'My Profile' },
    { href: '/education', label: 'My Education' }, 
    { href: '/planning', label: 'Planning' }, 
  ]

 
  if (!isMobile) {
    return (
      <>
        <header className="fixed top-0 left-0 right-0 h-16 bg-gradient-to-r from-teal-600 to-teal-700 shadow-lg z-50 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg flex items-center justify-center text-white text-xl transition-all duration-200 hover:scale-105"
              aria-label="Open menu"
            >
              ☰
            </button>
            <span className="text-white font-medium">Dashboard</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-white/90 text-sm">Administrator</span>
          </div>
        </header>
        <div className={`
          fixed inset-0 z-[60] transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'visible' : 'invisible pointer-events-none'}
        `}>
          <div
            className={`absolute inset-0 bg-black transition-opacity duration-300 ${
              isSidebarOpen ? 'opacity-40' : 'opacity-0'
            }`}
            onClick={() => setIsSidebarOpen(false)}
          />
          <aside className={`
            fixed left-0 top-0 h-full w-80 bg-white shadow-xl transition-transform duration-300 ease-in-out z-[70]
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center space-x-4">
               
                <div>
                  <h2 className="font-semibold text-gray-900">Embria Leilani</h2>
                  <p className="text-sm text-gray-500">Software Developer</p>
                </div>
              </div>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            <nav className="p-6">
              <ul className="space-y-2">
                {menuItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`
                        block px-4 py-3.5 rounded-lg transition-all duration-200 text-base font-medium
                        ${pathname === item.href
                          ? 'bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 border-l-4 border-teal-600 shadow-sm'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600 hover:pl-5'
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
              <div className="text-center">
                <p className="text-sm text-gray-600 font-medium">© 2025 Embria Leilani</p>
                <p className="text-xs text-gray-400 mt-1">Software Engineering Student</p>
              </div>
            </div>
          </aside>
        </div>
        <div className="pt-16" />
      </>
    )
  }
  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-teal-600 to-teal-700 shadow-lg z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white text-xl transition-all duration-200"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
            
            <div className="w-9 h-9 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center text-white font-semibold">
              RN
            </div>
          </div>
          <div className="text-right">
            <h1 className="text-lg font-semibold text-white">
              {menuItems.find(item => item.href === pathname)?.label || 'Dashboard'}
            </h1>
            <p className="text-xs text-white/80 mt-0.5">
              {new Date().toLocaleDateString('id-ID', { 
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })} • {new Date().toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
        </div>
        <div className={`
          fixed top-16 left-0 right-0 bg-white shadow-xl border-t border-gray-100 transition-all duration-300 ease-in-out z-50
          ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden pointer-events-none'}
        `}>
          <nav className="p-4 overflow-y-auto max-h-[calc(100vh-4rem)]">
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      block px-4 py-3.5 rounded-lg transition-colors duration-200 text-base font-medium
                      ${pathname === item.href
                        ? 'bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 border-l-4 border-teal-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600'
                      }
                    `}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="mt-6 pt-4 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-600 font-medium">Embria Leilani</p>
              <p className="text-xs text-gray-400 mt-1">Software Engineering Program</p>
            </div>
          </nav>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <div className="pt-20" />
    </>
  )
}