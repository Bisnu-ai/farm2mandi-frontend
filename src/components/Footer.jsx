import React from 'react';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-emerald-950 via-green-900 to-emerald-950 overflow-hidden">
      {/* Organic Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="leaf-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50,10 Q70,30 60,50 Q50,70 40,50 Q30,30 50,10" fill="currentColor" className="text-white" opacity="0.4"/>
              <path d="M20,40 Q35,55 25,70 Q15,85 10,70 Q5,55 20,40" fill="currentColor" className="text-white" opacity="0.3"/>
              <path d="M80,70 Q90,82 85,95 Q80,108 70,95 Q65,82 80,70" fill="currentColor" className="text-white" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#leaf-pattern)"/>
        </svg>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl"></div>

      <div className="relative container mx-auto px-6 py-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Brand Section - Takes more space */}
          <div className="lg:col-span-4 space-y-4">
            {/* Logo */}
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="text-4xl transform group-hover:rotate-12 transition-transform duration-300">
                🌾
              </div>
              <div>
                <h2 className="text-3xl font-black text-white tracking-tight">
                  Farm2Mandi
                </h2>
                <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-lime-400 to-emerald-400 transition-all duration-500 rounded-full mt-0.5"></div>
              </div>
            </div>

            {/* Tagline with unique styling */}
            <div className="relative pl-3 border-l-2 border-lime-400/40">
              <p className="text-emerald-100 text-sm leading-relaxed font-light">
                Connecting farmers directly with buyers, removing middlemen and ensuring fair prices through digital transparency.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:border-lime-400/50 transition-all duration-300 hover:bg-white/10">
                <div className="text-xl font-bold text-lime-400">500+</div>
                <div className="text-xs text-emerald-200 mt-0.5">Farmers</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:border-lime-400/50 transition-all duration-300 hover:bg-white/10">
                <div className="text-xl font-bold text-lime-400">50K+</div>
                <div className="text-xs text-emerald-200 mt-0.5">Products</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:border-lime-400/50 transition-all duration-300 hover:bg-white/10">
                <div className="text-xl font-bold text-lime-400">₹2Cr+</div>
                <div className="text-xs text-emerald-200 mt-0.5">Revenue</div>
              </div>
            </div>

            {/* Social Links with unique design */}
            <div className="flex gap-2 pt-1">
              {['facebook', 'twitter', 'instagram', 'linkedin', 'youtube'].map((social) => (
                <button
                  key={social}
                  className="group relative w-10 h-10 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-lime-400 transition-all duration-300 hover:bg-lime-400/20 hover:-translate-y-1"
                  aria-label={social}
                >
                  <div className="absolute inset-0 flex items-center justify-center text-emerald-100 group-hover:text-lime-400 transition-colors">
                    {social === 'facebook' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    )}
                    {social === 'twitter' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                    )}
                    {social === 'instagram' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg>
                    )}
                    {social === 'linkedin' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    )}
                    {social === 'youtube' && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-lime-400 rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['Home', 'How It Works', 'Marketplace', 'About Us', 'Blog'].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-emerald-200 hover:text-lime-400 transition-colors duration-200 flex items-center gap-2 group text-sm"
                  >
                    <span className="w-0 group-hover:w-1.5 h-0.5 bg-lime-400 transition-all duration-300 rounded-full"></span>
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-lime-400 rounded-full"></span>
              Support
            </h3>
            <ul className="space-y-2">
              {['FAQs', 'Privacy Policy', 'Terms & Conditions', 'Contact Us', 'Help Center'].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-emerald-200 hover:text-lime-400 transition-colors duration-200 flex items-center gap-2 group text-sm"
                  >
                    <span className="w-0 group-hover:w-1.5 h-0.5 bg-lime-400 transition-all duration-300 rounded-full"></span>
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact with unique card design */}
          <div className="lg:col-span-4">
            <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-lime-400 rounded-full"></span>
              Get In Touch
            </h3>
            
            <div className="space-y-2.5">
              {/* Location */}
              <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:border-lime-400/50 transition-all duration-300 hover:bg-white/10">
                <div className="flex items-start gap-2.5">
                  <div className="text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300 animate-bounce">📍</div>
                  <div>
                    <div className="text-xs text-lime-400 font-semibold mb-0.5">Location</div>
                    <div className="text-emerald-100 text-sm">India</div>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:border-lime-400/50 transition-all duration-300 hover:bg-white/10">
                <div className="flex items-start gap-2.5">
                  <div className="text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300">✉️</div>
                  <div>
                    <div className="text-xs text-lime-400 font-semibold mb-0.5">Email</div>
                    <a href="mailto:sambunu1999@gmail.com" className="text-emerald-100 text-sm hover:text-lime-400 transition-colors break-all">
                      support@farm2mandi.com
                    </a>
                  </div>
                </div>
              </div>

             
              <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:border-lime-400/50 transition-all duration-300 hover:bg-white/10">
                <div className="flex items-start gap-2.5">
                  <div className="text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300">📞</div>
                  <div>
                    <div className="text-xs text-lime-400 font-semibold mb-0.5">Phone</div>
                    <a href="tel:+91XXXXXXXXXX" className="text-emerald-100 text-sm hover:text-lime-400 transition-colors">
                      +91 xxxxxxxxxx
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

       
        <div className="bg-gradient-to-r from-lime-500/10 to-emerald-500/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl mb-1 flex items-center gap-2">
                <span className="text-2xl">🌱</span>
                Stay Updated
              </h3>
              <p className="text-emerald-200 text-sm">Subscribe to get the latest updates on fresh produce and marketplace trends</p>
            </div>
            <div className="flex-1 max-w-md w-full">
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-5 py-2.5 text-white placeholder-emerald-300/50 focus:outline-none focus:border-lime-400 focus:bg-white/15 transition-all duration-300 text-sm"
                />
                <button className="bg-gradient-to-r from-lime-500 to-emerald-500 text-white px-6 py-2.5 rounded-xl font-semibold hover:from-lime-400 hover:to-emerald-400 transition-all duration-300 hover:shadow-lg hover:shadow-lime-500/30 hover:-translate-y-0.5 text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with wave separator */}
        <div className="relative">
          {/* Wave Divider */}
          <div className="absolute -top-4 left-0 right-0 h-4 overflow-hidden">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,0 Q300,40 600,20 T1200,0 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.03)" />
              <path d="M0,10 Q300,50 600,30 T1200,10 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.02)" />
            </svg>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="text-emerald-200 text-sm flex items-center gap-2">
              <span>© {new Date().getFullYear()} Farm2Mandi.</span>
              <span className="hidden md:inline">All rights reserved.</span>
              <span className="text-lime-400">🧑‍💻<span className='animate-pulse'>Bisnuprasad Samantay❤️</span></span>
            </div>
            
            {/* Trust Badges */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-emerald-200 text-xs">
                <div className="w-5 h-5 rounded-lg bg-lime-400/20 border border-lime-400/40 flex items-center justify-center">
                  <svg className="w-3 h-3 text-lime-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Secure</span>
              </div>
              
              <div className="flex items-center gap-1.5 text-emerald-200 text-xs">
                <div className="w-5 h-5 rounded-lg bg-lime-400/20 border border-lime-400/40 flex items-center justify-center">
                  <svg className="w-3 h-3 text-lime-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                </div>
                <span>Trusted</span>
              </div>
              
              <div className="flex items-center gap-1.5 text-emerald-200 text-xs">
                <div className="w-5 h-5 rounded-lg bg-lime-400/20 border border-lime-400/40 flex items-center justify-center">
                  <span className="text-lime-400 font-bold text-xs">✓</span>
                </div>
                <span>Verified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}