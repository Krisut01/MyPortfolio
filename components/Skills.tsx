const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      'Python',
      'JavaScript',
      'C',
      'Java',
      'PHP',
      'HTML',
      'CSS',
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      'Django',
      'Laravel',
      'Vue',
    ],
  },
  {
    title: 'AI/ML & Specializations',
    skills: [
      'Computer Vision',
      'Convolutional Neural Networks (CNNs)',
      'Edge Computing',
      'Model Quantization',
      'ML Kit',
      'Data Annotation (2D/3D Bounding Boxes)',
      'Segmentation',
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      'Git',
      'GitHub',
      'MySQL',
      'FALCON AI Platform',
      'Canva',
    ],
  },
  {
    title: 'IT Operations',
    skills: [
      'System Administration',
      'Network Configuration',
      'Technical Troubleshooting',
      'Documentation',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="gradient-bg relative overflow-hidden py-20 md:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl floating" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="section-title text-center">Technical & Professional Skills</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="card">
              <h3 className="text-xl font-serif font-semibold text-gray-900 mb-5">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 bg-gray-50 text-gray-700 text-sm font-medium rounded-md border border-gray-200 hover:bg-primary-50 hover:text-primary-700 hover:border-primary-200 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

