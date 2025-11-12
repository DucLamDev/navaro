'use client'

import { Search, Globe, User, Phone, ChevronDown, Menu } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const navigationItems = [
    {
      name: 'Products',
      items: [
        { title: 'Financial Management', href: '#' },
        { title: 'Construction Management', href: '#' },
        { title: 'Distribution Management', href: '#' },
        { title: 'Manufacturing Management', href: '#' },
        { title: 'Professional Services Management', href: '#' },
        { title: 'Retail Management', href: '#' },
      ]
    },
    {
      name: 'Industries',
      items: [
        { title: 'Construction', href: '#' },
        { title: 'Distribution', href: '#' },
        { title: 'Manufacturing', href: '#' },
        { title: 'Professional Services', href: '#' },
        { title: 'Retail', href: '#' },
        { title: 'eCommerce', href: '#' },
      ]
    },
    {
      name: 'Solutions',
      items: [
        { title: 'For Your Role', subtitle: 'Management', href: '#' },
        { title: 'Finance', href: '#' },
        { title: 'IT', href: '#' },
        { title: 'Operations', href: '#' },
        { title: 'Sales and Marketing', href: '#' },
      ]
    },
    {
      name: 'Pricing',
      items: [
        { title: 'Pricing', href: '#' },
        { title: 'Offers', href: '#' },
        { title: 'ERP ROI Calculator', href: '#' },
        { title: 'Construction Pricing Calculator', href: '#' },
      ]
    },
    {
      name: 'Services & Resources',
      items: [
        { title: 'Services', subtitle: 'Implementation and Planning', href: '#' },
        { title: 'Support Overview', href: '#' },
        { title: 'Resources', subtitle: 'Resource Center', href: '#' },
        { title: 'Events and Webinars', href: '#' },
        { title: 'Blog', href: '#' },
      ]
    },
  ]

  return (
    <>
      {/* Top banner */}
      <div className="bg-acumatica-navy text-white py-3 px-4 text-sm">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>Navaro Summit 2026. Join us in Seattle January 25-28!</span>
          </div>
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2">
              <Search size={18} />
            </button>
            <button className="flex items-center gap-2">
              <Globe size={18} />
              <span>English</span>
            </button>
            <button className="flex items-center gap-2">
              <User size={18} />
              <span>NavaroCares</span>
            </button>
            <button className="flex items-center gap-2">
              <Phone size={18} />
              <span>Contact Us</span>
            </button>
            <button>Log In</button>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 relative">
                <Image
                  src="/logo.svg"
                  alt="Navaro"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-bold text-xl">NAVARO</div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navigationItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="flex items-center gap-1 text-gray-700 hover:text-acumatica-cyan transition-colors py-6">
                    {item.name}
                    <ChevronDown size={16} />
                  </button>
                  
                  {/* Dropdown */}
                  {activeDropdown === item.name && (
                    <div className="absolute top-full left-0 bg-white shadow-2xl rounded-lg py-4 px-6 min-w-[280px] z-50">
                      {item.items.map((subItem, index) => (
                        <a
                          key={index}
                          href={subItem.href}
                          className="block py-2 text-gray-700 hover:text-acumatica-cyan transition-colors"
                        >
                          {subItem.title}
                          {subItem.subtitle && (
                            <span className="text-xs text-gray-500 block">{subItem.subtitle}</span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a href="#" className="text-gray-700 hover:text-acumatica-cyan transition-colors">Customer Stories</a>
              <a href="#" className="text-gray-700 hover:text-acumatica-cyan transition-colors">Marketplace</a>
            </nav>

            {/* CTA Button */}
            <button className="bg-acumatica-cyan text-white px-6 py-2 rounded-md hover:bg-cyan-500 transition-colors">
              Schedule a Demo
            </button>

            {/* Mobile menu button */}
            <button className="md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
