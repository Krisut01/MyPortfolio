const experiences = [
  {
    title: 'Academic Project Assistant',
    company: 'Caraga State University',
    period: 'Oct 2024 – Present',
    location: 'Butuan (Hybrid)',
    points: [
      'Developed full-stack applications using Laravel and Django frameworks to support academic research initiatives',
      'Diagnosed and resolved critical front-end and back-end issues in real-time, preventing project delays and ensuring continuous development progress',
      'Assisted and provided technical support to fellow students on software development best practices and collaborative coding techniques',
    ],
  },
  {
    title: 'IT Intern',
    company: 'Electric Cooperative',
    period: 'Nov 2022 – Present',
    location: 'Butuan (Hybrid)',
    points: [
      'Spearheaded the digitization of physical records, implementing a new digital filing system that improved document retrieval efficiency',
      'Automated key document workflows, significantly reducing manual paperwork and streamlining internal processes',
      'Supported system administration tasks, including network maintenance and the creation of technical documentation for internal IT protocols',
    ],
  },
  {
    title: 'Data Annotator & Quality Reviewer',
    company: 'Remotask (Scale AI) - Freelance',
    period: 'July 2021 – Jan 2022',
    location: 'Remote',
    points: [
      'Annotated thousands of 2D/3D images with high precision using the FALCON platform for autonomous vehicle perception models',
      'Promoted to Quality Reviewer; responsible for auditing colleagues\' work and ensuring high annotation accuracy across projects',
      'Contributed directly to high-quality training datasets used by leading AI companies, including OpenAI and Meta',
    ],
  },
  {
    title: 'IT Support & Admin Assistant',
    company: 'Educational Institution',
    period: 'Mar 2019 – Mar 2020',
    location: 'Butuan (On-site)',
    points: [
      'Resolved a wide range of hardware and software issues, minimizing system downtime',
      'Performed proactive maintenance and network configuration, enhancing overall system stability and user satisfaction',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="gradient-bg relative overflow-hidden py-20 md:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl floating" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="section-title text-center">Professional Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="card group relative">
              {/* Timeline indicator */}
              <div className="absolute -left-4 top-8 w-3 h-3 bg-primary-600 rounded-full border-4 border-white shadow-lg hidden md:block group-hover:scale-150 transition-transform"></div>
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 pb-4 border-b border-gray-200/50">
                <div className="flex-1">
                  <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-1 group-hover:text-primary-700 transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-primary-600 font-medium text-lg flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                    {exp.company}
                  </p>
                </div>
                <div className="text-sm text-gray-600 mt-3 md:mt-0 md:text-right space-y-1 bg-primary-50/50 px-4 py-2 rounded-lg border border-primary-100/50">
                  <p className="font-semibold text-primary-700">{exp.period}</p>
                  <p className="text-gray-500">{exp.location}</p>
                </div>
              </div>
              <ul className="space-y-3 text-gray-700 leading-relaxed">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex items-start group/item">
                    <span className="text-primary-600 mr-3 mt-1.5 flex-shrink-0 text-lg leading-none group-hover/item:scale-125 transition-transform">▸</span>
                    <span className="text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

