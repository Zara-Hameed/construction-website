import React from "react";
import logo2 from '../assets/logo2_footer.png'
import map from '../assets/map-footer.png'


export default function Footer() {
  return (
    <footer className="relative bg-[#0a0f14] text-slate-200">
      
      <div
        className="h-8 w-full opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 8px, transparent 8px, transparent 16px)",
        }}
      />

      <div className="footer-main">
        <div className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <img
                    src={logo2}
                    alt="Construction"
                    className="h-10 w-auto"
                  />
                  
                </div>
                <p className="max-w-md leading-relaxed text-slate-400">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do
                  eiusmod tempor incididunt ut labore.
                </p>
              </div>

         
              <div>
                <h4 className="mb-6 text-3xl font-extrabold">Quick Links</h4>
                <ul className="space-y-4 text-slate-300">
                  <li>
                    <a href="#" className="transition hover:text-white">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#" className="transition hover:text-white">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#" className="transition hover:text-white">
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#" className="transition hover:text-white">
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>

             
              <div>
                <h4 className="mb-6 text-3xl font-extrabold">Contact</h4>
                <p className="max-w-sm text-slate-300">
                  198 West 21th Street, Suite 721 New York,NY 10010
                </p>
                <ul className="mt-6 space-y-3 text-slate-300">
                  <li>
                    <a href="#" className="transition hover:text-white">
                      Phone: +95 (0) 123 456 789
                    </a>
                  </li>
                  <li>
                    <a href="#" className="transition hover:text-white">
                      Cell: +95 (0) 123 456 789
                    </a>
                  </li>
                </ul>
              </div>

            
              <div>
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="mb-6 flex w-full max-w-md overflow-hidden rounded-md bg-[#1a2430] shadow"
                >
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-transparent px-4 py-3 text-slate-200 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#202a36] px-5 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#273243]"
                  >
                    Sign Up
                  </button>
                </form>
                <div className="map-footer">
                  <img
                    src={map}
                    alt="Map"
                    className="h-40 w-full rounded-md object-cover opacity-80"
                  />
                </div>
              </div>
            </div>

            
            <div className="mt-14 border-t border-white/10 pt-6">
              <p className="text-slate-400">
                Copyright © {new Date().getFullYear()} All rights reserved | This
                template is made with <span className="mx-1">💖</span> by
                <a
                  className="ml-1 font-semibold text-orange-400 hover:text-orange-300"
                  href="https://colorlib.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Colorlib
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
