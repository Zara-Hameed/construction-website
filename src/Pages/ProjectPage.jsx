import React from 'react'
import PagesHero from '../Components/Pageshero'
import aboutImg from '../assets/about.jpg.webp'
import Project from '../Components/Projects'
const ProjectPage = () => {
  return (
    <div>
        <PagesHero
         title="Our Projects"
      bgImage={aboutImg}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Projects" }
      ]}

        />
        <Project/>
    </div>
  )
}

export default ProjectPage