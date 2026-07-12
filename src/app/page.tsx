'use client'

import {
  Hero,
  About,
  Products,
  Highlights,
  Promotions,
  Testimonials,
  Contact,
} from '@/components'

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Products />
      <Highlights />
      <Promotions />
      <Testimonials />
      <Contact />
    </main>
  )
}
