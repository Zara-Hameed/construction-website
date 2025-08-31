import React from "react";
import { User, MessageSquare, ChevronLeft, ChevronRight, Search } from "lucide-react";


import blog1 from "../assets/img/blog/single_blog_1.png";
import blog2 from "../assets/img/blog/single_blog_2.png";
import blog3 from "../assets/img/blog/single_blog_3.png";
import blog4 from "../assets/img/blog/single_blog_4.png";
import blog5 from "../assets/img/blog/single_blog_5.png";

import post1 from "../assets/img/post/post_1.png";
import post2 from "../assets/img/post/post_2.png";
import post3 from "../assets/img/post/post_3.png";
import post4 from "../assets/img/post/post_4.png";
import post5 from "../assets/img/post/post_5.png";
import post6 from "../assets/img/post/post_6.png";
import post7 from "../assets/img/post/post_7.png";
import post8 from "../assets/img/post/post_8.png";
import post9 from "../assets/img/post/post_9.png";
import post10 from "../assets/img/post/post_10.png";

const BlogItem = ({ img, day, mon, title, excerpt, categories, comments }) => (
  <article className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
    <div className="relative">
      <img className="w-full h-64 object-cover" src={img} alt="blog" />
      <a
        href="#"
        className="absolute left-4 -bottom-6 bg-primary text-white rounded-md shadow-md px-3 py-2 text-center w-16 flex flex-col items-center justify-center"
      >
        <span className="text-2xl font-bold leading-none">{day}</span>
        <span className="text-sm leading-tight">{mon}</span>
      </a>
    </div>

    <div className="p-6 pt-10">
      <a className="inline-block" href="single-blog.html">
        <h2 className="text-2xl font-semibold hover:text-primary transition-colors">
          {title}
        </h2>
      </a>
      <p className="text-muted-foreground mt-4">{excerpt}</p>
      <ul className="flex gap-6 text-sm mt-6 text-muted-foreground">
        <li>
          <a href="#" className="inline-flex items-center gap-2 hover:text-primary">
            <User className="size-4" /> {categories}
          </a>
        </li>
        <li>
          <a href="#" className="inline-flex items-center gap-2 hover:text-primary">
            <MessageSquare className="size-4" /> {comments} Comments
          </a>
        </li>
      </ul>
    </div>
  </article>
);

export default function BlogArea() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-12 gap-8">
       
          <div className="col-span-12 lg:col-span-8 mb-5 lg:mb-0">
            <div>
              <BlogItem
                img={blog1}
                day="15"
                mon="Jan"
                title="Google inks pact for new 35-storey office"
                excerpt="That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying."
                categories="Travel, Lifestyle"
                comments={3}
              />

              <BlogItem img={blog2} day="15" mon="Jan" title="Google inks pact for new 35-storey office" excerpt="That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying." categories="Travel, Lifestyle" comments={3} />

              <BlogItem img={blog3} day="15" mon="Jan" title="Google inks pact for new 35-storey office" excerpt="That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying." categories="Travel, Lifestyle" comments={3} />

              <BlogItem img={blog4} day="15" mon="Jan" title="Google inks pact for new 35-storey office" excerpt="That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying." categories="Travel, Lifestyle" comments={3} />

              <BlogItem img={blog5} day="15" mon="Jan" title="Google inks pact for new 35-storey office" excerpt="That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying." categories="Travel, Lifestyle" comments={3} />

           
              <nav className="flex items-center justify-center mt-8">
                <ul className="inline-flex items-center gap-2">
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-md border hover:bg-muted" aria-label="Previous">
                      <ChevronLeft className="size-5" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-md border hover:bg-muted">
                      1
                    </a>
                  </li>
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-md border bg-primary text-white">
                      2
                    </a>
                  </li>
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-md border hover:bg-muted" aria-label="Next">
                      <ChevronRight className="size-5" />
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <div className="space-y-8">
              
              <aside className="bg-white rounded-lg shadow-sm p-6">
                <form action="#" onSubmit={(e) => e.preventDefault()}>
                  <div className="mb-4">
                    <div className="flex">
                      <input
                        type="text"
                        className="flex-1 border rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Search Keyword"
                        onFocus={(e) => (e.target.placeholder = "")}
                        onBlur={(e) => (e.target.placeholder = "Search Keyword")}
                      />
                      <button type="button" className="px-4 border-y border-r rounded-r-md">
                        <Search className="size-5" />
                      </button>
                    </div>
                  </div>
                  <button className="w-full rounded-md bg-primary text-white py-2 font-medium" type="submit">
                    Search
                  </button>
                </form>
              </aside>

             
              <aside className="bg-white rounded-lg shadow-sm p-6">
                <h4 className="text-xl font-semibold mb-4">Category</h4>
                <ul className="divide-y">
                  {[["Resaurant food", "(37)"], ["Travel news", "(10)"], ["Modern technology", "(03)"], ["Product", "(11)"], ["Inspiration", "21"], ["Health Care (21)", "09"]].map(([label, count]) => (
                    <li key={label}>
                      <a href="#" className="flex items-center justify-between py-3 hover:text-primary">
                        <p>{label}</p>
                        <p>{count}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

             
              <aside className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-4">Recent Post</h3>
                {[
                  { img: post1, title: "From life was you fish...", time: "January 12, 2019" },
                  { img: post2, title: "The Amazing Hubble", time: "02 Hours ago" },
                  { img: post3, title: "Astronomy Or Astrology", time: "03 Hours ago" },
                  { img: post4, title: "Asteroids telescope", time: "01 Hours ago" },
                ].map((p) => (
                  <div className="flex gap-4 items-center mb-4 last:mb-0" key={p.title}>
                    <img src={p.img} alt="post" className="w-16 h-16 object-cover rounded" />
                    <div>
                      <a href="single-blog.html" className="hover:text-primary">
                        <h3 className="font-medium leading-snug">{p.title}</h3>
                      </a>
                      <p className="text-sm text-muted-foreground">{p.time}</p>
                    </div>
                  </div>
                ))}
              </aside>

            
              <aside className="bg-white rounded-lg shadow-sm p-6">
                <h4 className="text-xl font-semibold mb-4">Tag Clouds</h4>
                <ul className="flex flex-wrap gap-2">
                  {["project", "love", "technology", "travel", "restaurant", "life style", "design", "illustration"].map((t) => (
                    <li key={t}>
                      <a href="#" className="inline-block px-3 py-1 rounded-md border hover:bg-muted text-sm">
                        {t}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

            
              <aside className="bg-white rounded-lg shadow-sm p-6">
                <h4 className="text-xl font-semibold mb-4">Instagram Feeds</h4>
                <ul className="grid grid-cols-3 gap-3">
                  {[
                    { img: post5 },
                    { img: post6 },
                    { img: post7 },
                    { img: post8 },
                    { img: post9 },
                    { img: post10 },
                  ].map((p, i) => (
                    <li key={i}>
                      <a href="#">
                        <img className="w-full h-20 object-cover rounded" src={p.img} alt="insta" />
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

          
              <aside className="bg-white rounded-lg shadow-sm p-6">
                <h4 className="text-xl font-semibold mb-4">Newsletter</h4>
                <form action="#" onSubmit={(e) => e.preventDefault()}>
                  <div className="mb-4">
                    <input
                      type="email"
                      className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      onFocus={(e) => (e.target.placeholder = "")}
                      onBlur={(e) => (e.target.placeholder = "Enter email")}
                      placeholder="Enter email"
                      required
                    />
                  </div>
                  <button className="w-full rounded-md bg-primary text-white py-2 font-medium" type="submit">
                    Subscribe
                  </button>
                </form>
              </aside>
            </div>
          </div>
        </div>
      </div>

   
      <style>{`
        :root {
          --primary: 29 78 216;
          --muted-foreground: 71 85 105;
        }
        .bg-primary { background-color: rgb(var(--primary) / 1); }
        .text-primary { color: rgb(var(--primary) / 1); }
        .text-muted-foreground { color: rgb(var(--muted-foreground) / 1); }
        .hover\\:bg-muted:hover { background-color: rgb(241 245 249); }
      `}</style>
    </section>
  );
}
