import React from 'react';
import { Container, Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { FaReact, FaJs, FaPython, FaDatabase, FaGitAlt, FaBootstrap } from 'react-icons/fa';

const Skills = () => {
  const skills = [
    { name: 'React', percentage: 95, icon: FaReact, color: '#61DAFB' },
    { name: 'JavaScript', percentage: 90, icon: FaJs, color: '#F7DF1E' },
    { name: 'Python', percentage: 85, icon: FaPython, color: '#3776AB' },
    { name: 'Bootstrap', percentage: 80, icon: FaBootstrap, color: '#7952B3' },
    { name: 'PostgreSQL', percentage: 75, icon: FaDatabase, color: '#4169E1' },
    { name: 'Git', percentage: 90, icon: FaGitAlt, color: '#F05032' },
    { name: 'Flask', percentage: 70, icon: FaPython, color: '#000' }
  ];

  return (
    <section id="skills" className="py-5 bg-gradient-skills">
      <Container>
        <div className="text-center mb-5">
          <h2 className="gradient-text mb-3">Skills & Expertise</h2>
          <p className="lead opacity-90 max-w-2xl mx-auto">
            Modern technologies with proven experience
          </p>
        </div>

        <Row className="g-4">
          {skills.map((skill, index) => (
            <Col md={6} lg={4} key={index}>
              <Card className="skill-card glass-effect h-100 hover-lift border-0">
                <Card.Body className="p-4 text-center">
                  <div className="skill-icon mb-3" style={{fontSize: '3.5rem', color: skill.color}}>
                    <skill.icon />
                  </div>
                  <Card.Title className="h4 fw-bold mb-2">{skill.name}</Card.Title>
                  <Card.Text className="text-muted mb-4">Expert Level</Card.Text>
                  
                  <div className="progress-skill mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="fw-semibold">{skill.percentage}%</span>
                    </div>
                    <div className="progress-wrapper">
                      <ProgressBar 
                        now={skill.percentage} 
                        className="skill-progress"
                        variant="custom"
                        style={{height: '14px', borderRadius: '20px'}}
                      />
                    </div>
                  </div>

                  <small className="text-white-50">
                    {skill.name === 'React' && 'Building complex SPAs & PWAs'}
                    {skill.name === 'JavaScript' && 'ES6+ modern syntax'}
                    {skill.name === 'Python' && 'Backend & automation'}
                    {skill.name === 'Bootstrap' && 'Responsive design'}
                    {skill.name === 'PostgreSQL' && 'Database design'}
                    {skill.name === 'Git' && 'Version control expert'}
                    {skill.name === 'Flask' && 'RESTful APIs'}
                  </small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5">
          <div className="skill-stats d-flex justify-content-center flex-wrap gap-4">
            <div className="stat-item">
              <div className="stat-number">7+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8+</div>
              <div className="stat-label">Months Exp</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Skills;
