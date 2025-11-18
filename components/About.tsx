export default function About() {
  return (
    <section id="about" className="gradient-bg relative overflow-hidden py-20 md:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl floating" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="section-title text-center">About</h2>
        <div className="space-y-8 text-lg md:text-xl text-gray-700 leading-relaxed font-light">
          <p className="max-w-3xl mx-auto text-center">
          Aspiring Web Developer & AI Enthusiast with experience in full-stack development, building scalable web applications, and deploying AI/ML models for real-world solutions. Skilled in leading projects from concept to production, ensuring high-quality deliverables through rigorous testing and optimization.
          </p>
        
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-gray-900 mb-4">
                Education
              </h3>
              <div className="space-y-2 text-gray-700">
                <p className="font-medium text-lg">Bachelor of Science</p>
                <p className="font-medium text-primary-600">Information Technology</p>
                <p className="text-sm text-gray-600 mt-2">
                  Caraga State University
                </p>
                <p className="text-xs text-gray-500">Expected 2026</p>
              </div>
            </div>
            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-gray-900 mb-4">
                Location
              </h3>
              <p className="text-gray-700 text-lg">Butuan, Caraga</p>
              <p className="text-gray-600 text-sm mt-1">Philippines</p>
            </div>
            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-gray-900 mb-4">
                Work Style
              </h3>
              <p className="text-gray-700 text-lg">Hybrid & Remote</p>
              <p className="text-gray-600 text-sm mt-1">Flexible Collaboration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

