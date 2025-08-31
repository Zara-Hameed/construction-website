import React from "react";
import { ChevronRight } from "lucide-react";


import dImg from "../assets/d.jpg.webp";

import g1 from "../assets/g1.jpg.webp";
import g2 from "../assets/g2.jpg.webp";
import g3 from "../assets/g3.jpg.webp";
import g4 from "../assets/g4.jpg.webp";
import g5 from "../assets/g5.jpg.webp";
import g6 from "../assets/g6.jpg.webp";
import g7 from "../assets/g7.jpg.webp";
import g8 from "../assets/g8.jpg.webp";

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-[1170px] ${className}`}>{children}</div>
);


const Btn = ({
  children,
  variant = "default",
  outline = false, 
  radius = false,
  circle = false,
  arrow = false,
  size = "default", 
}) => {
  const base = "inline-flex items-center justify-center font-semibold transition-all duration-150 select-none";
  const paddings = {
    "e-large": "px-8 py-4 text-base",
    large: "px-7 py-3.5 text-sm",
    default: "px-6 py-3 text-sm",
    medium: "px-5 py-2.5 text-xs",
    small: "px-4 py-2 text-[11px]",
  }[size];

  const shape = circle ? "rounded-full" : radius ? "rounded-xl" : "rounded";

  const fill = {
    default: "bg-gray-900 text-white hover:opacity-90",
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    info: "bg-cyan-600 text-white hover:bg-cyan-700",
    warning: "bg-amber-500 text-white hover:bg-amber-600",
    danger: "bg-rose-600 text-white hover:bg-rose-700",
    link: "text-gray-700 hover:underline",
  }[variant];

  const border = {
    default: "border border-gray-300 text-gray-800 bg-white hover:bg-gray-50",
    primary: "border border-blue-600 text-blue-600 bg-white hover:bg-blue-50",
    success: "border border-emerald-600 text-emerald-600 bg-white hover:bg-emerald-50",
    info: "border border-cyan-600 text-cyan-600 bg-white hover:bg-cyan-50",
    warning: "border border-amber-500 text-amber-600 bg-white hover:bg-amber-50",
    danger: "border border-rose-600 text-rose-600 bg-white hover:bg-rose-50",
    link: "border border-transparent text-gray-700 hover:underline",
  }[variant];

  return (
    <a href="#" className={[base, paddings, shape, outline ? border : fill].join(" ")}> 
      <span>{children}</span>
      {arrow && <ChevronRight className="ml-2 h-4 w-4" />}
    </a>
  );
};

export default function ElementsExact() {
  return (
    <>
    
      <section className="button-area py-12">
        <Container className="border-t pt-8 px-4">
          <h3 className="text-heading text-2xl font-semibold mb-6">Sample Buttons</h3>

         
          <div className="button-group-area flex flex-wrap gap-3">
            <Btn>Default</Btn>
            <Btn variant="primary">Primary</Btn>
            <Btn variant="success">Success</Btn>
            <Btn variant="info">Info</Btn>
            <Btn variant="warning">Warning</Btn>
            <Btn variant="danger">Danger</Btn>
            <Btn variant="link">Link</Btn>
            <Btn outline>Disable</Btn>
          </div>

        
          <div className="button-group-area mt-10 flex flex-wrap gap-3">
            <Btn outline>Default</Btn>
            <Btn outline variant="primary">Primary</Btn>
            <Btn outline variant="success">Success</Btn>
            <Btn outline variant="info">Info</Btn>
            <Btn outline variant="warning">Warning</Btn>
            <Btn outline variant="danger">Danger</Btn>
            <Btn outline variant="link">Link</Btn>
            <Btn outline>Disable</Btn>
          </div>

           <div className="button-group-area mt-40 flex flex-wrap gap-3">
            <Btn radius>Default</Btn>
            <Btn radius variant="primary">Primary</Btn>
            <Btn radius variant="success">Success</Btn>
            <Btn radius variant="info">Info</Btn>
            <Btn radius variant="warning">Warning</Btn>
            <Btn radius variant="danger">Danger</Btn>
            <Btn radius variant="link">Link</Btn>
            <Btn radius outline>Disable</Btn>
          </div>

         
          <div className="button-group-area mt-10 flex flex-wrap gap-3">
            <Btn radius outline>Default</Btn>
            <Btn radius outline variant="primary">Primary</Btn>
            <Btn radius outline variant="success">Success</Btn>
            <Btn radius outline variant="info">Info</Btn>
            <Btn radius outline variant="warning">Warning</Btn>
            <Btn radius outline variant="danger">Danger</Btn>
            <Btn radius outline variant="link">Link</Btn>
            <Btn radius outline>Disable</Btn>
          </div>

      
          <div className="button-group-area mt-40 flex flex-wrap gap-3">
            <Btn circle>Default</Btn>
            <Btn circle variant="primary">Primary</Btn>
            <Btn circle variant="success">Success</Btn>
            <Btn circle variant="info">Info</Btn>
            <Btn circle variant="warning">Warning</Btn>
            <Btn circle variant="danger">Danger</Btn>
            <Btn circle variant="link">Link</Btn>
            <Btn circle outline>Disable</Btn>
          </div>

          <div className="button-group-area mt-10 flex flex-wrap gap-3">
            <Btn circle outline>Default</Btn>
            <Btn circle outline variant="primary">Primary</Btn>
            <Btn circle outline variant="success">Success</Btn>
            <Btn circle outline variant="info">Info</Btn>
            <Btn circle outline variant="warning">Warning</Btn>
            <Btn circle outline variant="danger">Danger</Btn>
            <Btn circle outline variant="link">Link</Btn>
            <Btn circle outline>Disable</Btn>
          </div>

          <div className="button-group-area mt-40 flex flex-wrap gap-3">
            <Btn circle arrow variant="primary">Default</Btn>
            <Btn circle arrow variant="primary">Primary</Btn>
            <Btn circle arrow variant="success">Success</Btn>
            <Btn circle arrow variant="info">Info</Btn>
            <Btn circle arrow variant="warning">Warning</Btn>
            <Btn circle arrow variant="danger">Danger</Btn>
          </div>


          <div className="button-group-area mt-10 flex flex-wrap gap-3">
            <Btn circle outline arrow>Default</Btn>
            <Btn circle outline arrow variant="primary">Primary</Btn>
            <Btn circle outline arrow variant="success">Success</Btn>
            <Btn circle outline arrow variant="info">Info</Btn>
            <Btn circle outline arrow variant="warning">Warning</Btn>
            <Btn circle outline arrow variant="danger">Danger</Btn>
          </div>

        
          <div className="button-group-area mt-40 flex flex-wrap gap-3">
            <Btn size="e-large" variant="primary">Extra Large</Btn>
            <Btn size="large" variant="success">Large</Btn>
            <Btn size="default" variant="primary">Default</Btn>
            <Btn size="medium" variant="success">Medium</Btn>
            <Btn size="small" variant="primary">Small</Btn>
          </div>

       
          <div className="button-group-area mt-10 flex flex-wrap gap-3">
            <Btn size="e-large" outline variant="primary">Extra Large</Btn>
            <Btn size="large" outline variant="success">Large</Btn>
            <Btn size="default" outline variant="primary">Default</Btn>
            <Btn size="medium" outline variant="success">Medium</Btn>
            <Btn size="small" outline variant="primary">Small</Btn>
          </div>
        </Container>
      </section>

    
      <div className="whole-wrap py-12">
        <Container className="px-4">
       
          <div className="section-top-border border-t pt-8">
            <h3 className="mb-8 text-2xl font-semibold">Left Aligned</h3>
            <div className="grid grid-cols-12 gap-6 items-start">
              <div className="col-span-12 md:col-span-3">
                <img src={dImg} alt="" className="w-full h-auto rounded object-cover" />
              </div>
              <div className="col-span-12 md:col-span-9 md:mt-0 mt-5">
                <p className="text-gray-700 leading-relaxed">Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks such as Party Gaming and PlayTech left the United States. Overnight, online casino players found themselves being chased by the Federal government. But, after a fortnight, the online casino industry came up with a solution and new online casinos started taking root. These began to operate under a different business umbrella, and by doing that, rendered the transfer of money to and from them legal. A major part of this was enlisting electronic banking systems that would accept this new clarification and start doing business with me. Listed in this article are the electronic banking systems that accept players from the United States that wish to play in online casinos.</p>
              </div>
            </div>
          </div>

       
          <div className="section-top-border text-right pt-10">
            <h3 className="mb-8 text-2xl font-semibold">Right Aligned</h3>
            <div className="grid grid-cols-12 gap-6 items-start">
              <div className="col-span-12 md:col-span-9 order-2 md:order-1">
                <p className="text-right text-gray-700 leading-relaxed">Over time, even the most sophisticated, memory packed computer can begin to run slow if we don’t do something to prevent it. The reason why has less to do with how computers are made and how they age and more to do with the way we use them. You see, all of the daily tasks that we do on our PC from running programs to downloading and deleting software can make our computer sluggish. To keep this from happening, you need to understand the reasons why your PC is getting slower and do something to keep your PC running at its best. You can do this through regular maintenance and PC performance optimization programs</p>
                <p className="text-right text-gray-700 leading-relaxed">Before we discuss all of the things that could be affecting your PC’s performance, let’s talk a little about what symptoms</p>
              </div>
              <div className="col-span-12 md:col-span-3 order-1 md:order-2">
                <img src={dImg} alt="" className="w-full h-auto rounded object-cover" />
              </div>
            </div>
          </div>

          
          <div className="section-top-border pt-10">
            <h3 className="mb-8 text-2xl font-semibold">Definition</h3>
            <div className="grid grid-cols-12 gap-6">
              {[1,2,3].map((n)=> (
                <div key={n} className="single-defination col-span-12 md:col-span-4 p-6 rounded border border-gray-200">
                  <h4 className="mb-5 text-lg font-semibold">Definition 0{n}</h4>
                  <p className="text-gray-700">Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks</p>
                </div>
              ))}
            </div>
          </div>

  
          <div className="section-top-border pt-10">
            <h3 className="mb-8 text-2xl font-semibold">Block Quotes</h3>
            <blockquote className="generic-blockquote border-l-4 border-gray-900 bg-gray-50 p-6 rounded-r text-gray-700 italic">
              “Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks such as Party Gaming and PlayTech left the United States. Overnight, online casino players found themselves being chased by the Federal government. But, after a fortnight, the online casino industry came up with a solution and new online casinos started taking root. These began to operate under a different business umbrella, and by doing that, rendered the transfer of money to and from them legal. A major part of this was enlisting electronic banking systems that would accept this new clarification and start doing business with me. Listed in this article are the electronic banking”
            </blockquote>
          </div>

    
          <div className="section-top-border pt-10">
            <h3 className="mb-8 text-2xl font-semibold">Image Gallery</h3>
            <div className="row gallery-item grid grid-cols-12 gap-4">
             
              {[g1,g2,g3].map((img,i)=> (
                <div key={i} className="col-md-4 col-span-12 md:col-span-4">
                  <a href={img} className="img-pop-up block group" target="_blank" rel="noreferrer">
                    <div className="single-gallery-image w-full h-48 rounded bg-center bg-cover shadow-sm group-hover:opacity-90" style={{backgroundImage: `url(${img})`}} />
                  </a>
                </div>
              ))}
            
              {[g4,g5].map((img,i)=> (
                <div key={`lg-${i}`} className="col-md-6 col-span-12 md:col-span-6">
                  <a href={img} className="img-pop-up block group" target="_blank" rel="noreferrer">
                    <div className="single-gallery-image w-full h-56 rounded bg-center bg-cover shadow-sm group-hover:opacity-90" style={{backgroundImage: `url(${img})`}} />
                  </a>
                </div>
              ))}
            \
              {[g6,g7,g8].map((img,i)=> (
                <div key={`b-${i}`} className="col-md-4 col-span-12 md:col-span-4">
                  <a href={img} className="img-pop-up block group" target="_blank" rel="noreferrer">
                    <div className="single-gallery-image w-full h-48 rounded bg-center bg-cover shadow-sm group-hover:opacity-90" style={{backgroundImage: `url(${img})`}} />
                  </a>
                </div>
              ))}
            </div>
          </div>

         
          <div className="section-top-border pt-10">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 md:col-span-4">
                <h3 className="mb-5 text-xl font-semibold">Image Gallery</h3>
                <div className="typography space-y-1">
                  <h1 className="text-4xl font-bold">This is header 01</h1>
                  <h2 className="text-3xl font-semibold">This is header 02</h2>
                  <h3 className="text-2xl font-semibold">This is header 03</h3>
                  <h4 className="text-xl font-semibold">This is header 04</h4>
                  <h5 className="text-lg font-semibold">This is header 01</h5>
                  <h6 className="text-base font-semibold">This is header 01</h6>
                </div>
              </div>

              <div className="col-span-12 md:col-span-4">
                <h3 className="mb-5 text-xl font-semibold">Unordered List</h3>
                <ul className="unordered-list list-disc pl-5 space-y-1 text-gray-700">
                  <li>Fta Keys</li>
                  <li>For Women Only Your Computer Usage</li>
                  <li>
                    Facts Why Inkjet Printing Is Very Appealing
                    <ul className="list-disc pl-5 mt-1">
                      <li>
                        Addiction When Gambling Becomes
                        <ul className="list-disc pl-5 mt-1">
                          <li>Protective Preventative Maintenance</li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                  <li>Dealing With Technical Support 10 Useful Tips</li>
                  <li>Make Myspace Your Best Designed Space</li>
                  <li>Cleaning And Organizing Your Computer</li>
                </ul>
              </div>

              <div className="col-span-12 md:col-span-4">
                <h3 className="mb-5 text-xl font-semibold">Ordered List</h3>
                <ol className="ordered-list list-decimal pl-5 space-y-1 text-gray-700">
                  <li><span>Fta Keys</span></li>
                  <li><span>For Women Only Your Computer Usage</span></li>
                  <li>
                    <span>Facts Why Inkjet Printing Is Very Appealing</span>
                    <ol className="ordered-list-alpha list-[lower-alpha] pl-5 mt-1">
                      <li>
                        <span>Addiction When Gambling Becomes</span>
                        <ol className="ordered-list-roman list-[upper-roman] pl-5 mt-1">
                          <li><span>Protective Preventative Maintenance</span></li>
                        </ol>
                      </li>
                    </ol>
                  </li>
                  <li><span>Dealing With Technical Support 10 Useful Tips</span></li>
                  <li><span>Make Myspace Your Best Designed Space</span></li>
                  <li><span>Cleaning And Organizing Your Computer</span></li>
                </ol>
              </div>
            </div>
          </div>

         
          <div className="section-top-border pt-10">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-8 md:col-span-8">
                <h3 className="mb-8 text-2xl font-semibold">Form Element</h3>
                <form onSubmit={(e)=> e.preventDefault()} className="space-y-4">
                  <input type="text" placeholder="First Name" required className="single-input w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  <input type="text" placeholder="Last Name" required className="single-input w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  <input type="text" placeholder="Last Name" required className="single-input w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  <input type="email" placeholder="Email address" required className="single-input w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" />

                  <div className="input-group-icon relative">
                    <div className="icon absolute left-3 top-1/2 -translate-y-1/2">📍</div>
                    <input type="text" placeholder="Address" required className="single-input w-full rounded border border-gray-300 p-3 pl-9 focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  </div>

                  <div className="input-group-icon grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="form-select">
                      <select className="w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900">
                        <option>City</option>
                        <option>Dhaka</option>
                        <option>Dilli</option>
                        <option>Newyork</option>
                        <option>Islamabad</option>
                      </select>
                    </div>
                    <div className="form-select">
                      <select className="w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900">
                        <option>Country</option>
                        <option>Bangladesh</option>
                        <option>India</option>
                        <option>England</option>
                        <option>Srilanka</option>
                      </select>
                    </div>
                  </div>

                  <textarea placeholder="Message" required className="single-textarea w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900" rows={5} />

                  <input type="text" placeholder="Primary color" required className="single-input-primary w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                  <input type="text" placeholder="Accent color" required className="single-input-accent w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600" />
                  <input type="text" placeholder="Secondary color" required className="single-input-secondary w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-amber-600" />
                </form>
              </div>

            
              <div className="col-span-12 lg:col-span-3 md:col-span-4 md:mt-0 mt-8">
                <div className="single-element-widget">
                  <h3 className="mb-6 text-xl font-semibold">Switches</h3>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>01. Sample Switch</p>
                    <label className="primary-switch inline-flex cursor-pointer items-center">
                      <input type="checkbox" id="default-switch" className="peer sr-only" />
                      <span className="w-11 h-6 bg-gray-200 peer-checked:bg-gray-900 rounded-full relative transition-all after:content-[''] after:w-5 after:h-5 after:bg-white after:rounded-full after:absolute after:top-0.5 after:left-0.5 peer-checked:after:translate-x-5 after:transition-all" />
                    </label>
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>02. Primary Color Switch</p>
                    <label className="primary-switch inline-flex cursor-pointer items-center">
                      <input type="checkbox" id="primary-switch" defaultChecked className="peer sr-only" />
                      <span className="w-11 h-6 bg-blue-200 peer-checked:bg-blue-600 rounded-full relative transition-all after:content-[''] after:w-5 after:h-5 after:bg-white after:rounded-full after:absolute after:top-0.5 after:left-0.5 peer-checked:after:translate-x-5 after:transition-all" />
                    </label>
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>03. Confirm Color Switch</p>
                    <label className="confirm-switch inline-flex cursor-pointer items-center">
                      <input type="checkbox" id="confirm-switch" defaultChecked className="peer sr-only" />
                      <span className="w-11 h-6 bg-emerald-200 peer-checked:bg-emerald-600 rounded-full relative transition-all after:content-[''] after:w-5 after:h-5 after:bg-white after:rounded-full after:absolute after:top-0.5 after:left-0.5 peer-checked:after:translate-x-5 after:transition-all" />
                    </label>
                  </div>
                </div>

                <div className="single-element-widget mt-8">
                  <h3 className="mb-6 text-xl font-semibold">Selectboxes</h3>
                  <div className="default-select">
                    <select className="w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-gray-900">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>Arabic</option>
                      <option>Portuguise</option>
                      <option>Bengali</option>
                    </select>
                  </div>
                </div>

                <div className="single-element-widget mt-8">
                  <h3 className="mb-6 text-xl font-semibold">Checkboxes</h3>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>01. Sample Checkbox</p>
                    <input type="checkbox" id="default-checkbox" className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>02. Primary Color Checkbox</p>
                    <input type="checkbox" id="primary-checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>03. Confirm Color Checkbox</p>
                    <input type="checkbox" id="confirm-checkbox" className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-600" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>04. Disabled Checkbox</p>
                    <input type="checkbox" id="disabled-checkbox" disabled className="h-4 w-4 rounded border-gray-300 text-gray-300" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>05. Disabled Checkbox active</p>
                    <input type="checkbox" id="disabled-checkbox-active" defaultChecked disabled className="h-4 w-4 rounded border-gray-300 text-gray-300" />
                  </div>
                </div>

                <div className="single-element-widget mt-8">
                  <h3 className="mb-6 text-xl font-semibold">Radios</h3>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>01. Sample radio</p>
                    <input type="radio" name="r" id="default-radio" className="h-4 w-4 border-gray-300 text-gray-900 focus:ring-gray-900" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>02. Primary Color radio</p>
                    <input type="radio" name="r" id="primary-radio" defaultChecked className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>03. Confirm Color radio</p>
                    <input type="radio" name="r" id="confirm-radio" defaultChecked className="h-4 w-4 border-gray-300 text-emerald-600 focus:ring-emerald-600" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>04. Disabled radio</p>
                    <input type="radio" name="r2" id="disabled-radio" disabled className="h-4 w-4 border-gray-300 text-gray-300" />
                  </div>
                  <div className="switch-wrap flex items-center justify-between py-2">
                    <p>05. Disabled radio active</p>
                    <input type="radio" name="r3" id="disabled-radio-active" defaultChecked disabled className="h-4 w-4 border-gray-300 text-gray-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
