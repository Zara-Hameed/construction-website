import React from 'react'
import PagesHero from '../Components/Pageshero'
import aboutImg from '../assets/about.jpg.webp'
import ServicesSection from '../Components/Services'
const ServicesPage = () => {
  return (
    <div>
        <PagesHero  title="Our Services"
      bgImage={aboutImg}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Services" }
      ]}/>
      <ServicesSection/>
    </div>
  )
}

export default ServicesPage