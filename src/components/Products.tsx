'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart } from 'lucide-react'
import { products, categories } from '@/data/constants'

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('BOLOS')
  const [favorites, setFavorites] = useState<number[]>([])

  const filteredProducts = useMemo(() => {
    return products.filter(
      (product) =>
        selectedCategory === 'TODOS' || product.category === selectedCategory
    )
  }, [selectedCategory])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    )
  }

  return (
    <section id="produtos" className="py-20 bg-gradient-to-b from-white to-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            Nossos
            {' '}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Produtos
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Explore nossa deliciosa variedade
          </p>
        </motion.div>

        {/* Filtros de Categoria */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setSelectedCategory('TODOS')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              selectedCategory === 'TODOS'
                ? 'bg-gradient-gold text-white shadow-gold'
                : 'bg-white text-black border-2 border-gray-200 hover:border-gold'
            }`}
          >
            Ver Todos
          </button>
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-6 py-2 rounded-full font-bold transition-all flex items-center gap-2 ${
                selectedCategory === category.name
                  ? 'bg-gradient-gold text-white shadow-gold'
                  : 'bg-white text-black border-2 border-gray-200 hover:border-gold'
              }`}
            >
              <span>{category.icon}</span>
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Grid de Produtos */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
            >
              {/* Imagem */}
              <div className="relative h-64 bg-gradient-to-br from-beige to-honey/20 overflow-hidden">
                {product.highlight && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">
                    Destaque
                  </div>
                )}
                <div className="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {product.category === 'BOLOS' && '🎂'}
                  {product.category === 'TORTAS' && '🥧'}
                  {product.category === 'CROISSANTS' && '🥐'}
                  {product.category === 'PÃES' && '🍞'}
                  {product.category === 'DOCES' && '🍫'}
                  {product.category === 'SALGADOS' && '🥯'}
                </div>

                {/* Botão Favorito */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-gold hover:text-white transition-all"
                >
                  <Heart
                    size={20}
                    fill={favorites.includes(product.id) ? 'currentColor' : 'none'}
                    color={favorites.includes(product.id) ? '#FF4B4B' : 'currentColor'}
                  />
                </button>
              </div>

              {/* Conteúdo */}
              <div className="p-6">
                <p className="text-gold text-sm font-bold uppercase mb-2">
                  {product.category}
                </p>
                <h3 className="text-xl font-bold text-black mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {product.description}
                </p>

                {/* Preço e Botão */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gold">
                    R$ {product.price.toFixed(2)}
                  </span>
                  <button className="bg-gradient-gold text-white p-2 rounded-full hover:shadow-gold transition-all">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
