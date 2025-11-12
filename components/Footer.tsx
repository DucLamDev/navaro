'use client'

import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react'

export default function Footer() {
  const footerSections = [
    {
      title: 'Company',
      links: ['About Acumatica', 'Leadership', 'Careers', 'AcumaticaDares', 'Sponsorships', 'Newsroom', 'Release News', 'Blog', 'Contact Us'],
    },
    {
      title: 'Get Started',
      links: ['What is Cloud ERP?', 'Virtual Product Tour', 'Acumatica Product LitRrief', 'Acumatica Start FAQ', 'Awards and User Reviews', 'ERP Comparison', 'Acumatica Offers', 'Pricing'],
    },
    {
      title: 'Partners',
      links: ['ISV', 'VAR', 'Services', 'Alliance Members', 'Consultants', 'Developers', 'Partner Portal'],
    },
  ]

  return (
    <footer className="bg-acumatica-navy text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Logo and social */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-acumatica-cyan rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Acumatica</h3>
                <p className="text-xs text-gray-400">The Cloud ERP</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="hover:text-acumatica-cyan transition-colors">
                <Facebook size={20} />
              </button>
              <button className="hover:text-acumatica-cyan transition-colors">
                <Twitter size={20} />
              </button>
              <button className="hover:text-acumatica-cyan transition-colors">
                <Linkedin size={20} />
              </button>
              <button className="hover:text-acumatica-cyan transition-colors">
                <Youtube size={20} />
              </button>
            </div>
          </div>

          {/* Footer links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-bold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-gray-300 hover:text-acumatica-cyan transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400">
            © 2008 – 2025 Acumatica, Inc. All rights reserved
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-300 hover:text-acumatica-cyan transition-colors">Cookies</a>
            <a href="#" className="text-gray-300 hover:text-acumatica-cyan transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-acumatica-cyan transition-colors">Legal</a>
            <a href="#" className="text-gray-300 hover:text-acumatica-cyan transition-colors">Support</a>
            <a href="#" className="text-gray-300 hover:text-acumatica-cyan transition-colors">Report Abuse</a>
            <button className="text-gray-300 hover:text-acumatica-cyan transition-colors flex items-center gap-2">
              Your Privacy Choices 🔒
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
