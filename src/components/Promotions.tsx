'use client'

import { motion } from 'framer-motion'
import { Copy } from 'lucide-react'
import { promotions } from '@/data/constants'
import toast from 'react-hot-toast'

export default function Promotions() {
  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success(`Código ${code} copiado!`)
  }

  return (
    <section className="py-20 bg-gradient-to-r from-gold/20 via-honey/20 to-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            Promoções
            {' '}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              em Destaque
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Aproveite nossas ofertas especiais por tempo limitado
          </p>
        </motion.div>

        {/* Cards de Promoções */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promotions.map((promo, index) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all overflow-hidden relative"
            >
              {/* Elemento Decorativo */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-gold/10 rounded-bl-full" />

              <div className="relative z-10">
                {/* Badge */}
                <div className="inline-block bg-gradient-gold text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                  Promoção Especial
                </div>

                {/* Título */}
                <h3 className="text-5xl font-bold text-gold mb-4">
                  {promo.title}
                </h3>

                {/* Descrição */}
                <p className="text-gray-600 text-lg mb-6">
                  {promo.description}
                </p>

                {/* Código */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => copyCode(promo.code)}
                  className="flex items-center gap-2 bg-beige hover:bg-gold/10 text-black px-4 py-3 rounded-lg mb-4 w-full justify-center font-bold border-2 border-gold transition-all"
                >
                  <code className="text-lg">{promo.code}</code>
                  <Copy size={16} />
                </motion.button>

                {/* Validade */}
                <p className="text-sm text-gray-500">
                  Válido até: {new Date(promo.expires).toLocaleDateString('pt-BR')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Global */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-gold text-white px-10 py-4 rounded-full text-lg font-bold hover:shadow-gold transition-all hover:scale-105"
          >
            Aproveitar Promoção
          </a>
        </motion.div>
      </div>
    </section>
  )
}
