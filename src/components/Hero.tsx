'use client'

import { motion } from 'framer-motion'
import { ChevronDown, ShoppingBag } from 'lucide-react'
import { BiLogoWhatsapp } from 'react-icons/bi'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Fundo com Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gold/10 to-black" />

      {/* Elementos decorativos */}
      <motion.div
        className="absolute top-20 right-20 w-72 h-72 bg-gold/20 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-96 h-96 bg-honey/10 rounded-full blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Conteúdo */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo/Ícone */}
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-block"
        >
          <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center shadow-gold">
            <span className="text-5xl">🐝</span>
          </div>
        </motion.div>

        {/* Título */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-playfair font-bold mb-4"
        >
          <span className="text-white">Bem-vindo à</span>
          {' '}
          <span className="bg-gradient-gold bg-clip-text text-transparent">
            Doce Mel
          </span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-300 mb-8 font-poppins"
        >
          Panificadora & Confeitaria Premium
          <br />
          <span className="text-honey">Receitas Artesanais, Qualidade Garantida</span>
        </motion.p>

        {/* Descrição */}
        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto"
        >
          Descubra o sabor autêntico de pães, bolos e doces produzidos
          diariamente com os melhores ingredientes e muito amor.
        </motion.p>

        {/* Botões CTA */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <button className="bg-gradient-gold text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-gold transition-all hover:scale-105 flex items-center gap-2">
            <ShoppingBag size={20} />
            Ver Produtos
          </button>
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-gold text-gold px-8 py-4 rounded-full text-lg font-bold hover:bg-gold/10 transition-all flex items-center gap-2"
          >
            <BiLogoWhatsapp size={20} />
            Fazer Pedido
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-gold" size={32} />
        </motion.div>
      </motion.div>

      {/* Imagem de fundo paralaxe */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
      </div>
    </section>
  )
}
