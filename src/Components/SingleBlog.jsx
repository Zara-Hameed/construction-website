import React from "react";
import { Heart, MessageSquare, ChevronLeft, ChevronRight, Search, Facebook, Twitter, Dribbble, Instagram } from "lucide-react";

// Images (ensure these files exist in src/assets/...)
import singleBlog from "../assets/single_blog_1.png.webp";
import prevThumb from "../assets/preview.png.webp";
import nextThumb from "../assets/next.png.webp";
import authorImg from "../assets/author.png.webp";
import c1 from "../assets/comment_1.png.webp";
import c2 from "../assets/comment_2.png.webp";
import c3 from "../assets/comment_3.png.webp";
import post1 from "../assets/post_1.png.webp";
import post2 from "../assets/post_2.png.webp";
import post3 from "../assets/post_3.png.webp";
import post4 from "../assets/post_4.png.webp";
import post5 from "../assets/post_5.png.webp";
import post6 from "../assets/post_6.png.webp";
import post7 from "../assets/post_7.png.webp";
import post8 from "../assets/post_8.png.webp";
import post9 from "../assets/post_9.png.webp";
import post10 from "../assets/post_10.png.webp";

export default function BlogSingle() {
  return (
    <section className="blog_area single-post-area p-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-12 gap-8">

          <div className="col-span-12 lg:col-span-8">
            <article className="single-post">
              <div className="feature-img overflow-hidden rounded-2xl shadow-sm">
                <img className="w-full h-auto object-cover" src={singleBlog} alt="Feature" />
              </div>

              <div className="blog_details mt-8">
                <h2 className="text-2xl md:text-3xl font-semibold leading-snug">
                  Second divided from form fish beast made every of seas all gathered us saying he our
                </h2>

                <ul className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mt-4 mb-6">
                  <li>
                    <a href="#" className="inline-flex items-center gap-2 hover:text-gray-700">
                      <Heart className="w-4 h-4" /> Travel, Lifestyle
                    </a>
                  </li>
                  <li>
                    <a href="#" className="inline-flex items-center gap-2 hover:text-gray-700">
                      <MessageSquare className="w-4 h-4" /> 03 Comments
                    </a>
                  </li>
                </ul>

                <p className="text-gray-700 leading-relaxed mb-4">
                  MCSE boot camps have its supporters and its detractors. Some people do not understand why you should
                  have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of
                  the camp price. However, who has the willpower
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  MCSE boot camps have its supporters and its detractors. Some people do not understand why you should
                  have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of
                  the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training.
                  who has the willpower to actually
                </p>

                <div className="quote-wrapper my-6">
                  <blockquote className="quotes border-l-4 border-gray-900 bg-gray-50 p-6 rounded-r-xl text-gray-700 italic">
                    MCSE boot camps have its supporters and its detractors. Some people do not understand why you should
                    have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of
                    the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training.
                  </blockquote>
                </div>

                <p className="text-gray-700 leading-relaxed mb-4">
                  MCSE boot camps have its supporters and its detractors. Some people do not understand why you should
                  have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of
                  the camp price. However, who has the willpower
                </p>
                <p className="text-gray-700 leading-relaxed">
                  MCSE boot camps have its supporters and its detractors. Some people do not understand why you should
                  have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of
                  the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training.
                  who has the willpower to actually
                </p>
              </div>
            </article>

            
            <div className="navigation-top mt-10">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-center gap-4">
                <p className="like-info text-gray-600 inline-flex items-center gap-2">
                  <Heart className="w-4 h-4" /> Lily and 4 people like this
                </p>

                <ul className="social-icons flex items-center gap-3 justify-center">
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-100">
                      <Facebook className="w-4 h-4" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-100">
                      <Twitter className="w-4 h-4" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-100">
                      <Dribbble className="w-4 h-4" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-100">
                      <Instagram className="w-4 h-4" />
                    </a>
                  </li>
                </ul>
              </div>

              
              <div className="navigation-area mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 
                  <div className="nav-left flex items-center gap-4">
                    <div className="thumb w-20 h-16 overflow-hidden rounded-lg shrink-0">
                      <a href="#"><img className="w-full h-full object-cover" src={prevThumb} alt="Prev" /></a>
                    </div>
                    <div className="arrow">
                      <a href="#" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white">
                        <ChevronLeft className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="detials">
                      <p className="text-xs text-gray-500">Prev Post</p>
                      <a href="#" className="hover:underline"><h4 className="font-semibold">Space The Final Frontier</h4></a>
                    </div>
                  </div>

                  
                  <div className="nav-right flex items-center gap-4 justify-end">
                    <div className="detials text-right">
                      <p className="text-xs text-gray-500">Next Post</p>
                      <a href="#" className="hover:underline"><h4 className="font-semibold">Telescopes 101</h4></a>
                    </div>
                    <div className="arrow">
                      <a href="#" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white">
                        <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="thumb w-20 h-16 overflow-hidden rounded-lg shrink-0">
                      <a href="#"><img className="w-full h-full object-cover" src={nextThumb} alt="Next" /></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

     
            <div className="blog-author mt-10">
              <div className="flex items-center gap-5 p-6 rounded-2xl bg-gray-50">
                <img className="w-16 h-16 rounded-full object-cover" src={authorImg} alt="Author" />
                <div className="media-body">
                  <a href="#"><h4 className="font-semibold">Harvard milan</h4></a>
                  <p className="text-gray-600 text-sm mt-1">
                    Second divided from form fish beast made. Every of seas all gathered use saying you're, he our
                    dominion twon Second divided from
                  </p>
                </div>
              </div>
            </div>

            <div className="comments-area mt-10">
              <h4 className="text-xl font-semibold">05 Comments</h4>

              {[{img:c1},{img:c2},{img:c3}].map((it, idx) => (
                <div key={idx} className="comment-list mt-6">
                  <div className="single-comment">
                    <div className="flex items-start gap-4">
                      <div className="thumb shrink-0">
                        <img className="w-12 h-12 rounded-full object-cover" src={it.img} alt="comment" />
                      </div>
                      <div className="desc flex-1">
                        <p className="comment text-gray-700">
                          Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed,
                          give fill lesser bearing multiply sea night grass fourth day sea lesser
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            <h5 className="font-medium text-gray-800"><a href="#">Emilly Blunt</a></h5>
                            <p className="date">December 4, 2017 at 3:12 pm</p>
                          </div>
                          <div className="reply-btn">
                            <a href="#" className="uppercase text-xs tracking-wide font-semibold text-gray-900">reply</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            
            <div className="comment-form mt-10">
              <h4 className="text-xl font-semibold mb-6">Leave a Reply</h4>
              <form className="space-y-6" onSubmit={(e)=>e.preventDefault()}>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <textarea className="w-full rounded-xl border border-gray-200 p-4 focus:outline-none focus:ring-2 focus:ring-gray-900" name="comment" id="comment" cols={30} rows={6} placeholder="Write Comment" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <input className="form-control w-full rounded-xl border border-gray-200 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" name="name" id="name" type="text" placeholder="Name" />
                    <input className="form-control w-full rounded-xl border border-gray-200 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" name="email" id="email" type="email" placeholder="Email" />
                  </div>
                  <input className="form-control w-full rounded-xl border border-gray-200 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" name="website" id="website" type="text" placeholder="Website" />
                </div>
                <div>
                  <button type="submit" className="button button-contactForm btn_1 boxed-btn inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-500 text-white font-semibold shadow hover:opacity-90">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          
          <aside className="col-span-12 lg:col-span-4">
            <div className="blog_right_sidebar flex flex-col gap-8">
             
              <div className="single_sidebar_widget search_widget rounded-2xl p-6 border border-gray-200">
                <form onSubmit={(e)=>e.preventDefault()}>
                  <div className="form-group">
                    <div className="input-group mb-3 flex items-stretch">
                      <input type="text" className="flex-1 border border-gray-200 rounded-l-xl p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Search Keyword" />
                      <button className="btns border border-gray-200 border-l-0 rounded-r-xl px-4" type="button" aria-label="search">
                        <Search className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <button className="button rounded-xl bg-orange-500 text-white w-full py-3 font-semibold" type="submit">Search</button>
                </form>
              </div>

              <div className="single_sidebar_widget post_category_widget rounded-2xl p-6 border border-gray-200">
                <h4 className="widget_title text-lg font-semibold mb-4">Category</h4>
                <ul className="list flex flex-col divide-y divide-gray-100">
                  {[
                    ["Resaurant food", 37],
                    ["Travel news", 10],
                    ["Modern technology", 3],
                    ["Product", 11],
                    ["Inspiration", 21],
                    ["Health Care", 21],
                  ].map(([label, count], i) => (
                    <li key={i}>
                      <a href="#" className="flex items-center justify-between py-3 hover:text-gray-900">
                        <p>{label}</p>
                        <p>({count.toString().padStart(2, "0")})</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

          
              <div className="single_sidebar_widget popular_post_widget rounded-2xl p-6 border border-gray-200">
                <h3 className="widget_title text-lg font-semibold mb-4">Recent Post</h3>
                {[
                  {img: post1, title: "From life was you fish...", time: "January 12, 2019"},
                  {img: post2, title: "The Amazing Hubble", time: "02 Hours ago"},
                  {img: post3, title: "Astronomy Or Astrology", time: "03 Hours ago"},
                  {img: post4, title: "Asteroids telescope", time: "01 Hours ago"},
                ].map((p, i) => (
                  <div key={i} className="media post_item flex items-center gap-4 py-3">
                    <img className="w-16 h-16 rounded-lg object-cover" src={p.img} alt="post" />
                    <div className="media-body">
                      <a href="single-blog.html" className="hover:underline">
                        <h3 className="font-semibold leading-snug">{p.title}</h3>
                      </a>
                      <p className="text-sm text-gray-500">{p.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="single_sidebar_widget tag_cloud_widget rounded-2xl p-6 border border-gray-200">
                <h4 className="widget_title text-lg font-semibold mb-4">Tag Clouds</h4>
                <ul className="list flex flex-wrap gap-3">
                  {["project","love","technology","travel","restaurant","life style","design","illustration"].map((t) => (
                    <li key={t}>
                      <a href="#" className="inline-block text-sm px-3 py-1 rounded-full border border-gray-200 hover:bg-orange-500 hover:text-white">{t}</a>
                    </li>
                  ))}
                </ul>
              </div>

           
              <div className="single_sidebar_widget instagram_feeds rounded-2xl p-6 border border-gray-200">
                <h4 className="widget_title text-lg font-semibold mb-4">Instagram Feeds</h4>
                <ul className="instagram_row flex flex-wrap gap-3">
                  {[post5,post6,post7,post8,post9,post10].map((img, i) => (
                    <li key={i}>
                      <a href="#">
                        <img className="w-24 h-24 rounded-lg object-cover" src={img} alt="instagram" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

        
              <div className="single_sidebar_widget newsletter_widget rounded-2xl p-6 border border-gray-200">
                <h4 className="widget_title text-lg font-semibold mb-4">Newsletter</h4>
                <form onSubmit={(e)=>e.preventDefault()}>
                  <div className="form-group mb-4">
                    <input type="email" className="w-full rounded-xl border border-gray-200 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Enter email" required />
                  </div>
                  <button className="button rounded-xl bg-orange-500 text-white w-full py-3 font-semibold" type="submit">Subscribe</button>
                </form>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
