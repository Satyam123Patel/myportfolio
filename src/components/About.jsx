import { useEffect, useRef } from 'react'

export default function About({ id, onSectionChange }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onSectionChange(id)
        }
      },
      { threshold: 0.3 }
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
    <section id={id} ref={sectionRef} className="about">
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I am a dedicated Java Full Stack Developer from Katni, Madhya Pradesh, with a strong foundation 
              in backend engineering and software architecture. Currently pursuing my M.Tech in Computer Science 
              and Engineering at Lakshmi Narain College of Technology (LNCT), Bhopal (Jul 2026 - Present). 
              I completed my B.Tech in Computer Science and Engineering from GGITS, Jabalpur in 2025, followed by 
              a Post Graduate Diploma in Advanced Computing (PG-DAC) from C-DAC Bengaluru in Feb 2026.
            </p>
            <p>
              My technical expertise spans Core & Advanced Java, Spring Boot, Spring Security, Hibernate, React, and database systems 
              like MySQL and MongoDB. I hold industry-recognized certifications in AWS Cloud Foundations, 
              Machine Learning Foundations, and Cisco Networking Academy, demonstrating my commitment to continuous learning.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-num">7.97</span>
              <span className="stat-label">B.Tech CGPA</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">94.96%</span>
              <span className="stat-label">Pneumonet-V2 Accuracy</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">5</span>
              <span className="stat-label">Certs Earned</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">2</span>
              <span className="stat-label">Full-Stack Projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
