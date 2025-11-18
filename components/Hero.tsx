'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center gradient-bg pt-20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl floating" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Profile Image - Circular and Minimal */}
          <div
            className={`transition-all duration-700 ${
              mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200/40 to-primary-300/30 rounded-full blur-xl"></div>
              <div className="relative rounded-full overflow-hidden shadow-xl border-4 border-white/80 backdrop-blur-sm bg-white/10">
                <Image
                  src="/img/portfolio.png"
                  alt="Christian Quilaton - Professional Portrait"
                  width={256}
                  height={256}
                  className="w-full h-full object-cover"
                  priority
                  unoptimized
                />
              </div>
            </div>
          </div>

          {/* Text content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-primary-100/50 text-primary-700 text-sm font-semibold rounded-full border border-primary-200/50 backdrop-blur-sm">
                👋 Welcome to My Portfolio
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-gray-900 tracking-tight">
              Christian{' '}
              <span className="gradient-text">Quilaton</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 font-light mt-4">
              Aspiring Software Engineer & AI Researcher
            </p>
            <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
              Hands-on experience in full-stack development, computer vision, and edge computing. 
              Leading academic and commissioned projects from concept to deployment, building scalable systems, 
              and contributing to AI training datasets for industry leaders. Continuously learning and expanding 
              technical skills while applying them to real-world solutions that create business value.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Link
                href="#contact"
                className="px-8 py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                Get In Touch
              </Link>
              <Link
                href="#projects"
                className="px-8 py-3.5 border-2 border-primary-600 text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-all duration-300 hover:scale-105 transform backdrop-blur-sm bg-white/50"
              >
                View Projects
              </Link>
            </div>
            <div className="pt-10 flex justify-center space-x-6 text-gray-600">
              <a
                href="mailto:christianquilaton01@gmail.com"
                className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-300 transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-md"
                aria-label="Email"
                title="Email"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
              <a
                href="tel:09078884062"
                className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-300 transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-md"
                aria-label="Phone"
                title="Phone"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </a>
              <a
                href="https://github.com/Krisut01"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-300 transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-md"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

