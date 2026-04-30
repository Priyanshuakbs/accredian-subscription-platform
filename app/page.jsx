'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Clients from '@/components/Clients'
import AccredianEdge from '@/components/Features'
import DomainExpertise from '@/components/DomainExpertise'
import CourseSegmentation from '@/components/CourseSegmentation'
import WhoShouldJoin from '@/components/WhoShouldJoin'
import HowItWorks from '@/components/HowItWorks'
import FAQs from '@/components/FAQs'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'

export default function Home() {
  const [showForm, setShowForm] = useState(false)

  const openForm = () => setShowForm(true)
  const closeForm = () => setShowForm(false)

  return (
    <main className="min-h-screen">
      <Navbar onEnquireClick={openForm} />
      <Hero onEnquireClick={openForm} />
      <Stats />
      <Clients />
      <AccredianEdge />
      <DomainExpertise />
      <CourseSegmentation />
      <WhoShouldJoin />
      <HowItWorks />
      <FAQs />
      <Testimonials />
      <Pricing />
      <CTABanner onEnquireClick={openForm} />
      <Footer onEnquireClick={openForm} />
      <LeadForm isOpen={showForm} onClose={closeForm} />
    </main>
  )
}
