'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { BiLogoWhatsapp } from 'react-icons/bi'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { href: '#home', label: 'Início' },
    { href: '#produtos', label: 'Produtos' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#contato', label: 'Contato' },
  ]

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-gold to-honey rounded-full flex items-center justify-center">
              <span className="text-xl font-bold text-white">🐝</span>
            </div>
            <span className="text-xl font-playfair font-bold bg-gradient-to-r from-gold to-honey bg-clip-text text-transparent">
              Doce Mel
            </span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  isScrolled
                    ? 'text-black hover:text-gold'
                    : 'text-white hover:text-gold'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Botões */}
          <div className="hidden md:flex items-center space-x-4">
            <button className={`p-2 rounded-full transition-all ${
              isScrolled
                ? 'bg-gray-100 text-gold hover:bg-gold hover:text-white'
                : 'bg-white/20 text-white hover:bg-gold hover:text-white'
            }`}>
              <ShoppingCart size={20} />
            </button>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold text-white px-4 py-2 rounded-full hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <BiLogoWhatsapp size={20} />
              <span className="hidden sm:inline">Contatar</span>
            </a>
          </div>

          {/* Menu Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-md ${
              isScrolled ? 'text-black' : 'text-white'
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile Expandido */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-b-lg">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-black block px-3 py-2 rounded-md text-base font-medium hover:bg-gold/10 hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold text-white block px-3 py-2 rounded-md text-base font-medium hover:shadow-lg transition-all"
            >
              Contatar via WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  )
}
