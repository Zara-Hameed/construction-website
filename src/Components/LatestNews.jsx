import React from "react";
import news1 from '../assets/david_1.png'
import news2 from '../assets/david_2.png'



const posts = [
  {
    id: 1,
    date: { day: "24", month: "Nov" },
    category: "Porperties",
    title: "Footprints in Time is perfect House in Kurashiki",
    href: "#",
    image: news1,
  },
  {
    id: 2,
    date: { day: "24", month: "Nov" },
    category: "Porperties",
    title: "Footprints in Time is perfect House in Kurashiki",
    href: "#",
    image:news2,
  },
];

export default function LatestNewsSection() {
  return (
    <section className="latest-news-area py-20 md:py-24 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  
        <div className="relative mb-12 md:mb-16">
        
          <span
            aria-hidden
            className="pointer-events-none select-none absolute right-0 -top-6 hidden md:block text-[40px] lg:text-7xl font-extrabold uppercase tracking-widest text-slate-200/70"
          >
            Our Blog
          </span>
          <h2 className="relative z-10 inline-block bg-white pr-3 text-3xl md:text-6xl font-black uppercase tracking-wide text-slate-900">
            Latest News
          </h2>
        </div>

     
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="single-news group">
              <div className="relative overflow-hidden  shadow-lg ">
        
                <img
                  src={post.image}
                  alt="News"
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

              
                <div className="absolute top-0">
                  <div className="news-date text-center  bg-orange-500 shadow-md">
                    <span className="block px-5 pt-3 text-3xl font-extrabold leading-none text-white">{post.date.day}</span>
                    <p className="pb-2 text-sm font-semibold uppercase tracking-wide text-white/90">
                      {post.date.month}
                    </p>
                  </div>
                </div>

         
                <div className="news-caption bg-[#0b2a4a] text-white p-8">
                  <ul className="david-info mb-3 text-sm text-white/80">
                    <li>
                      <span className="opacity-60">|</span>
                      <span className="mx-3">{post.category}</span>
                    </li>
                  </ul>

                  <h3 className="text-2xl font-extrabold leading-snug">
                    <a
                      href={post.href}
                      className="outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-500 focus-visible:ring-offset-[#0b2a4a]"
                    >
                      {post.title}
                    </a>
                  </h3>

                  <a
                    href={post.href}
                    className="d-btn mt-4 inline-block font-semibold text-orange-500 hover:text-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    Read more »
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
