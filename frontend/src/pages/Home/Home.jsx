import React from 'react'
import Header from '../../components/Header'
import Hero from './Hero'
import Features from './Features'
import HowItWork from './HowItWork'
import CTASection from './CTASection'
import Footer from '../../components/Footer'

const Home = () => {
  return (
    <div className='home-page'>
      <Header/>
      <Hero />
      <Features />
      <HowItWork />
      <CTASection />
      <Footer />
    </div>
  )
}

export default Home
