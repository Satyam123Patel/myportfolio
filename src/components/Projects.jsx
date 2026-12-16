import { useEffect, useRef } from 'react'

const projectsData = [
  {
    title: 'Pet Adoption Management System',
    desc: 'Developed a full-stack web application connecting pet adopters with animal shelters. Built Spring Boot REST APIs with Spring Security, JWT authentication, and OTP-based email verification, paired with a responsive React frontend featuring an Admin Panel for managing users, pets, approval workflows, and analytics.',
    tags: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Hibernate', 'JDBC', 'MySQL', 'React', 'Node.js'],
    github: 'https://github.com/Satyam123Patel/Pet-Adoption-Management-System',
    demo: 'https://pet-adoption-management-system.vercel.app/'
  },
  {
    title: 'Pneumonet-V2',
    desc: 'Built a 3-class chest X-ray classifier (Normal, Pneumonia, Not X-ray) using transfer learning with EfficientNetB0 and TensorFlow on a Kaggle dataset of 5,863 images. Achieved 94.96% accuracy on a held-out test set of 774 images with 94.4% recall on pneumonia cases, deployed in a Flask web app with user authentication and prediction history.',
    tags: ['Python', 'TensorFlow', 'EfficientNetB0', 'Flask', 'SQLAlchemy', 'OpenCV', 'scikit-learn'],
    github: 'https://github.com/Satyam123Patel/Pneumonet-V2',
    demo: 'https://huggingface.co/spaces/Satyam-work/Pneumonet-V2'
  }
]

export default function Projects({ id, onSectionChange }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onSectionChange(id)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [id, onSectionChange])

  return (
    <section id={id} ref={sectionRef} className="projects">
      <div className="section-container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <svg className="icon"><use href="/icons.svg#github-icon" /></svg>
                    Code
                  </a>
                  {project.demo && project.demo !== project.github && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                      <svg className="icon"><use href="/icons.svg#documentation-icon" /></svg>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
