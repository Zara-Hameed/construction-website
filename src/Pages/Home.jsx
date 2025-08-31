import React from 'react'
import HeroSlider from '../Components/Hero'
import ServicesSection from '../Components/Services'
import About from '../Components/About'
import ContactSection from '../Components/Contact'
import Team from '../Components/Team'
import Project from '../Components/Projects'
import Testimonial from '../Components/Testimonial'
import LatestNewsSection from '../Components/LatestNews'

const Home = () => {
  return (
    <div>
        <HeroSlider/>
        <ServicesSection/>
       <About/>
      <ContactSection/>
        
         <Team/>
        <Project/>
     <Testimonial/>
         <LatestNewsSection/>
        
    </div>
  )
}

export default Home