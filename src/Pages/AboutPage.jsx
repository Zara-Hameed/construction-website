import React from 'react'
import About from '../Components/About'
import PagesHero from '../Components/Pageshero'
import aboutImg from '../assets/about.jpg.webp'
import Testimonial from '../Components/Testimonial'
import Team from '../Components/Team'
const AboutPage = () => {
  return (
    <div>
       <PagesHero  title="About Us"
      bgImage={aboutImg}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About" }
      ]}/>
    <About/>
    <Testimonial/>
   <Team/>


    </div>
  )
}

export default AboutPage