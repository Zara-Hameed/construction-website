import React, { useEffect, useRef } from "react";

export default function ContactForm() {
  const mapRef = useRef(null);

  useEffect(() => {
    const smUp = window.matchMedia("(min-width: 640px)").matches;
    if (!smUp) return;

    const existing = document.querySelector("script[data-google-maps]");

    function initMap() {
      if (!window.google || !window.google.maps || !mapRef.current) return;

      const grayStyles = [
        { featureType: "all", stylers: [{ saturation: -90 }, { lightness: 50 }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#ccdee9" }] },
      ];

      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: -31.197, lng: 150.744 },
        zoom: 9,
        styles: grayStyles,
        scrollwheel: false,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });

      new window.google.maps.Marker({
        position: { lat: -25.363, lng: 131.044 },
        map,
        title: "Uluru",
      });
    }

    if (existing) {
      if (window.google && window.google.maps) initMap();
      return;
    }

    const apiKey = "YOUR_GOOGLE_MAPS_API_KEY"; // <-- replace
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
    script.async = true;
    script.defer = true;
    script.setAttribute("data-google-maps", "true");
    script.onload = () => initMap();
    document.body.appendChild(script);
  }, []);

  return (
    <section className="contact-section p-8 sm:p-12 lg:p-16">
      <div className="container mx-auto max-w-6xl px-4">
       
<div className="hidden sm:block mb-5 pb-4">
  <div
    id="map"
    ref={mapRef}
    className="h-[480px] w-full max-w-2xl mx-auto relative overflow-hidden rounded-xl border border-gray-200"
  />
</div>


        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">Get in Touch</h2>

            <form
              className="form-contact contact_form"
              action="contact_process.php"
              method="post"
              id="contactForm"
              noValidate
            >
              <div className="space-y-6">
                <div>
                  <textarea
                    className="form-control w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 p-4 min-h-[180px]"
                    name="message"
                    id="message"
                    cols={30}
                    rows={9}
                    placeholder="Enter Message"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <input
                      className="form-control w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 p-3"
                      name="name"
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <input
                      className="form-control w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 p-3"
                      name="email"
                      id="email"
                      type="email"
                      placeholder="Email"
                    />
                  </div>
                </div>

                <div>
                  <input
                    className="form-control w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 p-3"
                    name="subject"
                    id="subject"
                    type="text"
                    placeholder="Enter Subject"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="button button-contactForm boxed-btn inline-flex items-center justify-center rounded-xl px-6 py-3 font-medium shadow-sm border border-transparent bg-orange-600 text-white hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                  >
                    Send
                  </button>
                </div>
              </div>
            </form>
          </div>

       
          <div className="lg:col-span-3 lg:col-start-10">
            <div className="space-y-6">
              <ContactInfo
                icon={<HomeIcon className="w-6 h-6" aria-hidden="true" />}
                title="Buttonwood, California."
                subtitle="Rosemead, CA 91770"
              />
              <ContactInfo
                icon={<TabletIcon className="w-6 h-6" aria-hidden="true" />}
                title="+1 253 565 2365"
                subtitle="Mon to Fri 9am to 6pm"
              />
              <ContactInfo
                icon={<MailIcon className="w-6 h-6" aria-hidden="true" />}
                title={<a href="#" className="hover:underline">[email protected]</a>}
                subtitle="Send us your query anytime!"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, title, subtitle }) {
  return (
    <div className="media contact-info flex items-start gap-4">
      <span className="contact-info__icon inline-flex items-center justify-center rounded-full bg-indigo-50 text-orange-600 p-3">
        {icon}
      </span>
      <div className="media-body">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-gray-600 mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

function HomeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 12l9-9 9 9" />
      <path d="M9 21V9h6v12" />
    </svg>
  );
}

function TabletIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  );
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 4h16v16H4z" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}
