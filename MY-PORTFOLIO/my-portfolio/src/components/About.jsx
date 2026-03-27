import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
  const stats = [
    { label: 'Projects', value: 8, suffix: '+' },
    { label: 'Experience', value: '9', suffix: 'Months' },
    { label: 'Clients', value: 3, suffix: '+' },
    { label: 'Contributions', value: 5, suffix: '+' }
  ];

  return (
    <section id="about" className="py-5" style={{background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)'}}>
      <Container>
        <Row className="align-items-center">
          <Col lg={4} className="text-center mb-5 mb-lg-0">
            <div className="profile-image mb-4 mx-auto">
              <img 
                src="/WhatsApp Image 2026-03-19 at 5.58.22 PM.jpeg"
                alt="Abdiaziz Mahat Ali" 
                className="img-fluid rounded-circle shadow-lg profile-photo"
                style={{width: '250px', height: '250px', objectFit: 'cover'}}
              />
            </div>
          </Col>
          <Col lg={8}>
            <h2 className="mb-5 text-center text-lg-start gradient-text">About Me</h2>
            <p className="lead mb-4 text-white-80">
Rising Full-Stack Developer with 9 months of hands-on experience building production-ready web applications. 
              Passionate about React, Flask, and modern development practices. 
              Rapidly growing through real-world projects and continuous learning.
            </p>
            <p className="mb-5 opacity-90">
Actively building projects and gaining practical experience through challenging real-world applications.
              Always learning and adapting to the latest technologies.
            </p>
            
            {/* Stats */}
            <div className="stats-grid mb-5">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="stat-number h2 mb-1" style={{fontSize: '3rem', color: '#667eea'}}>
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-white-70">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">2025 - Present</div>
                <div className="timeline-content">
                  <h5>Full-Stack Developer</h5>
                  <p>Building full-stack applications with React, Flask, and database management.</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;

