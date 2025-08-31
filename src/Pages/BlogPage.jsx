import React from 'react'
import PagesHero from '../Components/Pageshero'
import aboutImg from '../assets/about.jpg.webp'
import BlogArea from '../Components/BlogSection'
const BlogPage = () => {
  return (
    <div>
        <PagesHero
        title="Blog"
      bgImage={aboutImg}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Blog" }
      ]}
        />
        <BlogArea/>
    </div>
  )
}

export default BlogPage