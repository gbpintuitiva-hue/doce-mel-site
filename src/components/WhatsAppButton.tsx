'use client'

import { motion } from 'framer-motion'
import { BiLogoWhatsapp } from 'react-icons/bi'
import { contactInfo } from '@/data/constants'

export default function WhatsAppButton() {
  const phoneNumber = contactInfo.whatsapp.replace(/\D/g, '')
  const message = 'Olá! Gostaria de saber mais sobre os produtos da Doce Mel.'

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 left-8 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <BiLogoWhatsapp size={32} />
      </motion.div>
    </motion.a>
  )
}
