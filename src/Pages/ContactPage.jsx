import React from 'react'
import PagesHero from '../Components/Pageshero'
import aboutImg from '../assets/about.jpg.webp'
import ContactForm from '../Components/ContactForm'
const ContactPage = () => {
  return (
    <div>
      <PagesHero
      title="Contact Us"
            bgImage={aboutImg}
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Contact" }
            ]}/>
          <ContactForm/>
    </div>
  )
}

export default ContactPage