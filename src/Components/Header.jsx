import React, { useState } from "react";
import { Link } from "react-router-dom"; 
import {
  FaTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaGooglePlusG,
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import logo from "../assets/logo.png"; 
import loder_logo from "../assets/loder-logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full z-50">
    
      <div className="header-area header-transparent">
        <div className="main-header">
      
          <div className="header-top hidden lg:block bg-[#0f1419]/70 text-white text-sm">
            <div className="container-fluid mx-auto px-6 xl:px-10">
              <div className="w-full py-2">
                <div className="flex items-center justify-between">
                
                  <div className="header-info-left">
                    <ul className="flex flex-wrap items-center gap-6">
                      <li>+(123) 1234-567-8901</li>
                      <li>
                        <a
                          href="mailto:example@email.com"
                          className="hover:text-amber-400"
                        >
                          example@email.com
                        </a>
                      </li>
                      <li>Mon - Sat 8:00 - 17:30, Sunday - CLOSED</li>
                    </ul>
                  </div>

                  
                  <div className="header-info-right">
                    <ul className="header-social flex items-center gap-4">
                      <li>
                        <a href="#" className="hover:text-amber-400">
                          <FaTwitter />
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-amber-400">
                          <FaFacebookF />
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-amber-400">
                          <FaLinkedinIn />
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-amber-400">
                          <FaGooglePlusG />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="header-bottom sticky top-0 z-[70] bg-[#0f1419]/80 backdrop-blur supports-[backdrop-filter]:bg-[#0f1419]/60 text-white">
            <div className="container-fluid mx-auto px-4 lg:px-6 xl:px-10">
              <div className="flex items-center py-3 lg:py-4">
              
                <div className="w-1/3 lg:w-2/12 flex-shrink-0">
                  <div className="logo">
                    <Link to="/" className="big-logo hidden lg:inline-block">
                      <img src={logo} alt="Logo" className="h-12 w-auto" />
                    </Link>
                    <Link to="/" className="small-logo inline-block lg:hidden">
                      <img src={loder_logo} alt="Logo" className="h-10 w-auto" />
                    </Link>
                  </div>
                </div>

            
                <div className="w-0 lg:w-8/12 flex-1">
                  <div className="main-menu hidden lg:block">
                    <nav>
                      <ul
                        id="navigation"
                        className="flex justify-center gap-8 font-medium"
                      >
                        <li>
                          <Link to="/" className="hover:text-amber-400">Home</Link>
                        </li>
                        <li>
                          <Link to="/about" className="hover:text-amber-400">About</Link>
                        </li>
                        <li>
                          <Link to="/projects" className="hover:text-amber-400">Projects</Link>
                        </li>
                        <li>
                          <Link to="/services" className="hover:text-amber-400">Services</Link>
                        </li>

                   
                        <li className="relative group">
                          <Link to="/blog" className="hover:text-amber-400">Blog</Link>
                          <ul className="submenu absolute left-0 top-full z-[80] hidden min-w-[180px] rounded-md bg-white py-2 text-slate-800 shadow-lg group-hover:block">
                            <li>
                              <Link to="/blog" className="block px-4 py-2 hover:bg-slate-100">Blog</Link>
                            </li>
                            <li>
                              <Link to="/blog/1" className="block px-4 py-2 hover:bg-slate-100">
                                Blog Details
                              </Link>
                            </li>
                          </ul>
                        </li>

                   
                        <li className="relative group">
                          <span className="hover:text-amber-400 cursor-pointer">Pages</span>
                          <ul className="submenu absolute left-0 top-full z-[80] hidden min-w-[200px] rounded-md bg-white py-2 text-slate-800 shadow-lg group-hover:block">
                            <li>
                              <Link to="/elements" className="block px-4 py-2 hover:bg-slate-100">Element</Link>
                            </li>
                            <li>
                              <Link to="/projects" className="block px-4 py-2 hover:bg-slate-100">
                                Projects Details
                              </Link>
                            </li>
                            <li>
                              <Link to="/services" className="block px-4 py-2 hover:bg-slate-100">
                                Services Details
                              </Link>
                            </li>
                          </ul>
                        </li>

                        <li>
                          <Link to="/contact" className="hover:text-amber-400">Contact</Link>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>

             
                <div className="w-2/3 lg:w-2/12 flex justify-end">
                  <div className="hidden lg:block">
                    <Link
                      to="/contact"
                      className="btn inline-block rounded-md bg-orange-600 px-5 py-2 font-semibold hover:bg-orange-700"
                    >
                      Contact Now
                    </Link>
                  </div>

                  <button
                    className="lg:hidden text-3xl -mr-1"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open menu"
                  >
                    ☰
                  </button>
                </div>
              </div>

              <div className="block lg:hidden" />
            </div>
          </div>
        </div>
      </div>

   
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-[#0f1419]/95 text-white transform ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-[90]`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-3xl"
            aria-label="Close menu"
          >
            <IoClose />
          </button>
        </div>

        <nav className="p-4">
          <ul className="flex flex-col gap-4">
            <li><Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Home</Link></li>
            <li><Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">About</Link></li>
            <li><Link to="/projects" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Projects</Link></li>
            <li><Link to="/services" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Services</Link></li>

            <li>
              <details>
                <summary className="cursor-pointer hover:text-amber-400">Blog</summary>
                <ul className="ml-4 mt-2 flex flex-col gap-2 text-sm">
                  <li><Link to="/blog" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Blog</Link></li>
                  <li><Link to="/blog/1" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Blog Details</Link></li>
                </ul>
              </details>
            </li>

            <li>
              <details>
                <summary className="cursor-pointer hover:text-amber-400">Pages</summary>
                <ul className="ml-4 mt-2 flex flex-col gap-2 text-sm">
                  <li><Link to="/elements" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Element</Link></li>
                  <li><Link to="/projects" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Projects Details</Link></li>
                  <li><Link to="/services" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Services Details</Link></li>
                </ul>
              </details>
            </li>

            <li><Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-amber-400">Contact</Link></li>

            <li>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 block rounded-md bg-orange-600 px-4 py-2 text-center font-semibold hover:bg-orange-700"
              >
                Contact Now
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
