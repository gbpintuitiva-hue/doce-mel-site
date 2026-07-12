'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { BiLogoWhatsapp, BiLogoInstagram, BiLogoFacebook } from 'react-icons/bi'
import { contactInfo } from '@/data/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Menu',
      links: ['Início', 'Produtos', 'Sobre', 'Contato'],
    },
    {
      title: 'Informações',
      links: ['Privacidade', 'Termos de Uso', 'FAQ', 'Blog'],
    },
    {
      title: 'Contato',
      links: [
        { label: 'WhatsApp', href: `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}` },
        { label: 'Email', href: `mailto:${contactInfo.email}` },
        { label: 'Telefone', href: `tel:${contactInfo.phone}` },
      ],
    },
  ]

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Conteúdo Principal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16"
        >
          {/* Logo e Descrição */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center">
                <span className="text-xl">🐝</span>
              </div>
              <span className="text-2xl font-playfair font-bold bg-gradient-gold bg-clip-text text-transparent">
                Doce Mel
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Panificadora & Confeitaria Premium. Receitas artesanais, qualidade garantida.
            </p>
            
            {/* Redes Sociais */}
            <div className="flex gap-4 mt-6">
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all"
              >
                <BiLogoInstagram size={20} />
              </a>
              <a
                href={contactInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all"
              >
                <BiLogoFacebook size={20} />
              </a>
              <a
                href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all"
              >
                <BiLogoWhatsapp size={20} />
              </a>
            </div>
          </div>

          {/* Links de Footer */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-bold text-gold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {typeof link === 'string' ? (
                      <a
                        href="#"
                        className="text-gray-400 hover:text-gold transition-colors text-sm"
                      >
                        {link}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-gray-400 hover:text-gold transition-colors text-sm"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Divisor */}
        <div className="border-t border-gold/20" />

        {/* Rodapé Final */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Doce Mel. Todos os direitos reservados.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1 mt-4 md:mt-0">
            Feito com
            <Heart size={16} className="text-red-500 fill-red-500" />
            pela Doce Mel
          </p>
        </div>
      </div>
    </footer>
  )
}
