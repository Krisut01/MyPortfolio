'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

type Project = {
  title: string
  type: string
  description: string
  tech: string[]
  highlights: string[]
  gallery?: string[]
}

const thesisGallery = [
  '/projects/thesis-files/admindashboard1.png',
  '/projects/thesis-files/admindashboard2.png',
  '/projects/thesis-files/admindashboard3.png',
  '/projects/thesis-files/admindashboard4.png',
  '/projects/thesis-files/admindashboard5.png',
  '/projects/thesis-files/admindashboard6.png',
  '/projects/thesis-files/admindashboard7.png',
  '/projects/thesis-files/admindashboard8.png',
  '/projects/thesis-files/admindashboard9.png',
  '/projects/thesis-files/admindashboard10.png',
  '/projects/thesis-files/FacultyDashboard1.png',
  '/projects/thesis-files/FacultyDashboard2.png',
  '/projects/thesis-files/FacultyDashboard3.png',
  '/projects/thesis-files/FacultyDashboard4.png',
  '/projects/thesis-files/StudentDashboard1.png',
  '/projects/thesis-files/StudentDashboard2.png',
  '/projects/thesis-files/StudentDashboard3.png',
]

const crimeGallery = [
  '/projects/crime-management/CrimeReport1.png',
  '/projects/crime-management/CrimeReport2.png',
  '/projects/crime-management/CrimeReport3.png',
  '/projects/crime-management/CrimeReport4.png',
  '/projects/crime-management/CrimeReport5.png',
  '/projects/crime-management/CrimeReport6.png',
]

const driverFatigueGallery = [
  '/projects/driver-fatigue/DriverFatigue.png',
]

const featuredProjects: Project[] = [
  {
    title: 'Edge Computing-Based Driver Fatigue Detection System',
    type: 'Thesis Project',
    description:
      'Architected and developed a real-time fatigue detection system using multi-feature computer vision analysis with Convolutional Neural Networks (CNNs).',
    tech: ['Python', 'OpenCV', 'TensorFlow/Lite', 'ML Kit', 'Model Quantization', 'CNNs', 'Edge Computing'],
    highlights: [
      'Multi-feature analysis (eye aspect ratio, yawning, head pose) with CNNs',
      'Implemented quantized models on mobile devices using ML Kit for on-device AI',
      'Low-latency, privacy-preserving inference without cloud connectivity',
    ],
    gallery: driverFatigueGallery,
  },
  {
    title: 'Thesis Files Management System',
    type: 'Commissioned Project for Caraga State University',
    description:
      'Designed and delivered a secure, multi-role document management system for handling sensitive academic work.',
    tech: ['Laravel', 'MySQL', 'JavaScript', 'RBAC'],
    highlights: [
      'Robust role-based access control (RBAC) ensuring data integrity',
      'Secure document processing and storage for academic clients',
      'Full-stack application with comprehensive authentication',
    ],
    gallery: thesisGallery,
  },
  {
    title: 'Online Crime Management System',
    type: 'Commissioned Project for Student Academic Submission',
    description:
      'Developed a comprehensive web platform for crime reporting and case management with administrative dashboard for law enforcement use.',
    tech: ['Django', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Engineered secure user authentication and granular permissions',
      'Role-based access for civilians, officers, and administrators',
      'Comprehensive case tracking and evidence management',
    ],
    gallery: crimeGallery,
  },
]

const additionalProjects: Project[] = [
  {
    title: 'Virtual Eco-Tourism Platform',
    type: 'Commissioned Project for Student Academic Submission',
    description:
      'Developed a virtual tourism platform showcasing eco-friendly destinations with interactive virtual tour capabilities.',
    tech: ['Laravel/Django', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Interactive virtual tour capabilities and environmental information systems',
      'User interface for exploring destinations and booking eco-tourism activities',
      'Promotes sustainable tourism and environmental awareness',
    ],
  },
  {
    title: 'QR Code Attendance Scanner System',
    type: 'Academic Project',
    description:
      'Automated attendance tracking system using QR code scanning technology with real-time recording and reporting functionality.',
    tech: ['Java/Django', 'MySQL', 'QR Code API', 'JavaScript'],
    highlights: [
      'Real-time attendance recording and reporting',
      'QR code generation and scanning functionality',
      'Automated reporting and database integration',
    ],
  },
  {
    title: 'Mental Health Website',
    type: 'Academic Project',
    description:
      'Informational website with resources and support features for mental health awareness and education.',
    tech: ['Laravel/Django', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'User-friendly interface with content management',
      'Resource sharing and support features',
      'Responsive layout for accessibility',
    ],
  },
  {
    title: 'Peer Lending Site',
    type: 'Academic Project',
    description:
      'Simple peer-to-peer lending platform with user registration, loan management, and transaction tracking.',
    tech: ['Laravel/Django', 'MySQL', 'JavaScript'],
    highlights: [
      'User registration and authentication',
      'Loan processing and management workflow',
      'Transaction tracking and secure processing',
    ],
  },
  {
    title: 'Clinic Appointment Management System',
    type: 'Academic Project',
    description:
      'Appointment scheduling system for healthcare facilities with patient registration and calendar management.',
    tech: ['Laravel/Django', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Calendar management and appointment booking',
      'Notification features and appointment history',
      'User interface for patients and healthcare providers',
    ],
  },
  {
    title: 'Web-Based Queue Management System',
    type: 'Academic Project',
    description:
      'Queue management system for organizing and managing service queues with real-time tracking.',
    tech: ['Laravel/Django', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Real-time queue tracking and notifications',
      'Customer queue position viewing',
      'Administrative dashboard for queue operations',
    ],
  },
  {
    title: 'Organization Membership Management System',
    type: 'Academic Project',
    description:
      'Membership management system for academic organizations and clubs with registration and tracking features.',
    tech: ['Laravel/Django', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Member registration and profile management',
      'Role-based access control for members and officers',
      'Membership renewal and event management features',
    ],
  },
]

const ProjectCard = ({
  project,
  onViewGallery,
}: {
  project: Project
  onViewGallery?: (project: Project) => void
}) => (
  <div className="card group h-full flex flex-col relative">
    {/* Decorative corner accent */}
    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-100/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    
    <div className="mb-6 flex-grow relative z-10">
      <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-700 bg-primary-50/80 rounded-full uppercase tracking-wider border border-primary-200/50 mb-4">
        {project.type}
      </span>
      <h3 className="text-2xl font-serif font-semibold text-gray-900 mt-3 mb-3 group-hover:text-primary-700 transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-600 text-base leading-relaxed mb-5">{project.description}</p>
      <div className="bg-gradient-to-br from-gray-50/50 to-primary-50/30 rounded-xl p-4 border border-gray-100/50">
        <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-primary-600 rounded-full"></span>
          Key Features
        </h4>
        <ul className="space-y-2.5 text-sm text-gray-700">
          {project.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start group/item">
              <span className="text-primary-600 mr-2.5 mt-0.5 flex-shrink-0 text-lg leading-none group-hover/item:scale-125 transition-transform">▸</span>
              <span className="leading-relaxed">{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
    {project.gallery && (
      <div className="mt-6 relative z-10">
        <button
          onClick={() => onViewGallery?.(project)}
          className="w-full px-4 py-3 text-sm font-semibold text-white bg-primary-600 rounded-xl hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all duration-300 shadow-sm hover:shadow-md"
        >
          View Project
        </button>
      </div>
    )}
    <div className="mt-6 flex flex-wrap gap-2 pt-5 border-t border-gray-200/50 relative z-10">
      {project.tech.map((tech, i) => (
        <span
          key={i}
          className="tech-badge"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
)

export default function Projects() {
  const [showMore, setShowMore] = useState(false)
  const [galleryState, setGalleryState] = useState<{
    project: Project
    index: number
  } | null>(null)

  useEffect(() => {
    if (galleryState) {
      document.body.classList.add('overflow-hidden')
      // Hide navbar when modal is open
      const navbar = document.querySelector('nav')
      if (navbar) {
        navbar.style.zIndex = '40'
      }
    } else {
      document.body.classList.remove('overflow-hidden')
      // Restore navbar z-index
      const navbar = document.querySelector('nav')
      if (navbar) {
        navbar.style.zIndex = ''
      }
    }
    return () => {
      document.body.classList.remove('overflow-hidden')
      const navbar = document.querySelector('nav')
      if (navbar) {
        navbar.style.zIndex = ''
      }
    }
  }, [galleryState])

  const openGallery = (project: Project) => {
    if (!project.gallery) return
    // Use requestAnimationFrame for smooth opening
    requestAnimationFrame(() => {
      setGalleryState({ project, index: 0 })
    })
  }

  const closeGallery = () => {
    setGalleryState(null)
  }

  const showNextImage = () => {
    setGalleryState((prev) => {
      if (!prev || !prev.project.gallery) return prev
      const nextIndex = (prev.index + 1) % prev.project.gallery.length
      return { ...prev, index: nextIndex }
    })
  }

  const showPrevImage = () => {
    setGalleryState((prev) => {
      if (!prev || !prev.project.gallery) return prev
      const total = prev.project.gallery.length
      const nextIndex = (prev.index - 1 + total) % total
      return { ...prev, index: nextIndex }
    })
  }

  return (
    <section id="projects" className="gradient-bg relative overflow-hidden py-20 md:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl floating" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="section-title text-center">Projects</h2>
        
        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} onViewGallery={openGallery} />
          ))}
        </div>

        {/* View More Button */}
        {!showMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowMore(true)}
              className="card group hover:shadow-xl transition-all duration-300 cursor-pointer w-full max-w-md text-center py-10 border-2 border-dashed border-primary-300/50 hover:border-primary-500 bg-gradient-to-br from-primary-50/30 to-white hover:from-primary-100/40 hover:to-primary-50/20"
            >
              <div className="flex flex-col items-center">
                <div className="p-4 bg-primary-100/50 rounded-full mb-4 group-hover:bg-primary-200/50 transition-colors">
                  <svg
                    className="w-10 h-10 text-primary-600 group-hover:scale-110 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-semibold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">
                  View More Projects
                </h3>
                <p className="text-gray-600 text-sm">
                  Explore additional academic and commissioned projects
                </p>
              </div>
            </button>
          </div>
        )}

        {/* Additional Projects */}
        {showMore && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900">
                Additional Projects
              </h3>
              <button
                onClick={() => setShowMore(false)}
                className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
                Show Less
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalProjects.map((project, index) => (
                <ProjectCard key={index} project={project} onViewGallery={openGallery} />
              ))}
            </div>
          </div>
        )}

        {/* Gallery Modal */}
        {galleryState && galleryState.project.gallery && (
          <div 
            data-modal
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 pt-20 pb-4 md:pt-24 md:pb-8 animate-fadeIn"
            style={{ 
              animation: 'fadeIn 0.2s ease-out',
            }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-200 z-[95] animate-fadeIn"
              onClick={closeGallery}
              style={{ animation: 'fadeIn 0.2s ease-out' }}
            />
            <div 
              className="relative bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[calc(100vh-8rem)] p-6 md:p-10 z-[100] overflow-hidden flex flex-col gap-4 transform transition-all duration-200 animate-scaleIn"
              style={{ 
                animation: 'scaleIn 0.2s ease-out',
              }}
            >
              <button
                onClick={closeGallery}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-[110] p-2 rounded-full bg-white/90 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 text-gray-600 hover:text-gray-900"
                aria-label="Close gallery"
              >
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="mb-4 text-center">
                <p className="text-xs uppercase tracking-widest text-primary-500 font-semibold">Project Gallery</p>
                <h3 className="text-2xl font-serif font-bold text-gray-900">{galleryState.project.title}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  {galleryState.index + 1} / {galleryState.project.gallery.length}
                </p>
              </div>
              <div className="flex items-center gap-4 flex-1">
                <button
                  onClick={showPrevImage}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 shadow-sm hover:shadow-md hover:scale-110"
                  aria-label="Previous image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="relative w-full h-[45vh] md:h-[60vh] rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
                  <Image
                    key={galleryState.index}
                    src={galleryState.project.gallery[galleryState.index]}
                    alt={`${galleryState.project.title} screenshot ${galleryState.index + 1}`}
                    fill
                    sizes="(max-width: 768px) 90vw, 800px"
                    className="object-contain transition-opacity duration-300"
                    priority
                  />
                </div>
                <button
                  onClick={showNextImage}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 shadow-sm hover:shadow-md hover:scale-110"
                  aria-label="Next image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

