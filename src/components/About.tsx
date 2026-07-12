'use client'

import { motion } from 'framer-motion'
import { Award, Heart, Leaf, Zap } from 'lucide-react'

export default function About() {
  const benefits = [
    {
      icon: Award,
      title: 'Qualidade Premium',
      description: 'Ingredientes selecionados e receitas testadas',
    },
    {
      icon: Heart,
      title: 'Feito com Amor',
      description: 'Cada produto preparado com dedicação e carinho',
    },
    {
      icon: Leaf,
      title: 'Ingredientes Frescos',
      description: 'Produção diária com matérias-primas de primeira qualidade',
    },
    {
      icon: Zap,
      title: 'Entrega Rápida',
      description: 'Seus pedidos sempre fresquinhos e pontuais',
    },
  ]

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            <span className="text-black">Sobre a</span>
            {' '}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Doce Mel
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Uma história de tradição, qualidade e paixão por panificação
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              A Doce Mel nasceu de um sonho: compartilhar com as pessoas
              o melhor da panificação artesanal. Desde 2015, estamos
              comprometidos em oferecer produtos de qualidade premium
              para sua família.
            </p>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              Cada receita foi desenvolvida com cuidado, respeitando
              tradições culinárias e incorporando inovações modernas.
              Usamos apenas ingredientes frescos e de procedência garantida.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Nosso objetivo é simples: transformar cada dia em algo mais
              doce, oferecendo produtos que alimentem corpo e alma.
            </p>
          </motion.div>

          {/* Imagem */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-96 bg-gradient-to-br from-gold/20 to-honey/20 rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-9xl">👨‍🍳</span>
                <p className="text-gold font-bold mt-4">Feito com amor</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Benefícios */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-beige/50 to-honey/10 p-8 rounded-xl text-center hover:shadow-lg transition-all"
              >
                <div className="inline-block p-4 bg-gradient-gold rounded-full mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-black mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
