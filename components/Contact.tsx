export default function Contact() {
  return (
    <section id="contact" className="gradient-bg relative overflow-hidden py-20 md:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl floating" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="section-title text-center">Get In Touch</h2>
        <div className="card text-center">
          <p className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed font-light">
            I'm actively seeking opportunities to contribute to innovative projects, collaborate with forward-thinking teams, 
            and apply my technical expertise to solve real-world challenges. Let's connect and explore how we can create value together.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="mailto:christianquilaton01@gmail.com"
              className="flex flex-col items-center p-6 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors group"
            >
              <svg
                className="w-8 h-8 text-primary-600 mb-3 group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
              <p className="text-primary-600 text-sm break-all">
              christianquilaton01@gmail.com
              </p>
            </a>
            <a
              href="tel:09078884062"
              className="flex flex-col items-center p-6 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors group"
            >
              <svg
                className="w-8 h-8 text-primary-600 mb-3 group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
              <p className="text-primary-600 text-sm">09078884062</p>
            </a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-center items-center gap-6">
            <div className="text-center">
              <p className="text-gray-600">
                <span className="font-semibold">Location:</span> Butuan, Caraga, Philippines
              </p>
            </div>
            <div className="text-center">
              <a
                href="https://github.com/Krisut01"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 font-semibold flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                GitHub: github.com/Krisut01
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

