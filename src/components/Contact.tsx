'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { BiLogoWhatsapp } from 'react-icons/bi'
import { contactInfo } from '@/data/constants'
import toast from 'react-hot-toast'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      // Simular envio do formulário
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast.success('Mensagem enviada com sucesso!')
      setFormData({ name: '', email: '', phone: '', message: '' })
    } catch (error) {
      toast.error('Erro ao enviar mensagem')
    } finally {
      setLoading(false)
    }
  }

  const contactItems = [
    {
      icon: Phone,
      label: 'Telefone',
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
    },
    {
      icon: MapPin,
      label: 'Endereço',
      value: contactInfo.address,
      href: contactInfo.maps,
    },
  ]

  return (
    <section id="contato" className="py-20 bg-gradient-to-b from-beige to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            Entre em
            {' '}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Contato
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Faremos o máximo para responder rapidamente
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Informações de Contato */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-black mb-8">
              Informações de Contato
            </h3>

            {/* Itens de Contato */}
            <div className="space-y-6 mb-8">
              {contactItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 p-4 rounded-lg hover:bg-white/50 transition-all"
                  >
                    <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center text-white flex-shrink-0">
                      <Icon size={24} />
                    </div>
                    <div>
                      <p className="text-gold font-bold">{item.label}</p>
                      <p className="text-gray-600">{item.value}</p>
                    </div>
                  </motion.a>
                )
              })}
            </div>

            {/* Horários */}
            <div className="bg-white/50 rounded-lg p-6 mb-8">
              <h4 className="font-bold text-black mb-4">Horário de Funcionamento</h4>
              <div className="space-y-2 text-gray-600">
                <p>
                  <strong>Segunda a Sexta:</strong> {contactInfo.hours.weekday}
                </p>
                <p>
                  <strong>Sábado e Domingo:</strong> {contactInfo.hours.weekend}
                </p>
              </div>
            </div>

            {/* Redes Sociais */}
            <div>
              <h4 className="font-bold text-black mb-4">Redes Sociais</h4>
              <div className="flex gap-4">
                <a
                  href={contactInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  📷
                </a>
                <a
                  href={contactInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  👍
                </a>
                <a
                  href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  <BiLogoWhatsapp size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Formulário */}
          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="space-y-6">
              {/* Nome */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-all"
                  placeholder="(11) 99999-9999"
                />
              </div>

              {/* Mensagem */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-all resize-none"
                  placeholder="Digite sua mensagem..."
                />
              </div>

              {/* Botão Enviar */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-gold text-white py-3 rounded-lg font-bold hover:shadow-gold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send size={20} />
                {loading ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </div>
          </motion.form>
        </div>

        {/* Mapa */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 rounded-2xl overflow-hidden h-96 shadow-lg"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.4906916457636!2d-46.6522!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzknMTAuOCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  )
}
