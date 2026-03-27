import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';

const Projects = () => {
  const projects = [
    {
      title: 'Feet Management System',
      image: 'https://images.unsplash.com/photo-1558494949-ef0d38d3f617?w=600&h=400&fit=crop&ixlib=rs-4.0.3',
      description: 'Comprehensive fleet management platform with real-time tracking, route optimization, and driver management.',
      tech: ['React', 'Flask', 'PostgreSQL', 'Real-time'],
      demo: 'https://feet-management-system-7.onrender.com/',
      icon: '🚛'
    },
    {
      title: 'Simple Calculator',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop&ixlib=rs-4.0.3',
      description: 'Modern, responsive calculator app with advanced mathematical operations and beautiful UI.',
      tech: ['React', 'Tailwind CSS', 'Vercel'],
      demo: 'https://simple-calculator-git-main-abdiaziz100s-projects.vercel.app/',
      icon: '🧮'
    }
  ];

  return (
    <section id="projects" className="py-5 projects-section">
      <Container>
        <div className="section-header">
          <h2 className="section-title gradient-text">My Projects</h2>
          <p className="section-subtitle lead">Real-world applications I've built and deployed</p>
        </div>
        
        <Row>
          {projects.map((project, index) => (
            <Col lg={6} md={6} key={index} className="mb-5">
              <Card className="project-card border-0 h-100 shadow-lg hover-scale">
                <div className="position-relative">
                  <Card.Img variant="top" className="project-image" src={project.image} alt={project.title} />
                  <div className="project-icon-overlay position-absolute top-50 start-50 translate-middle">
                    <span className="fs-1">{project.icon}</span>
                  </div>
                </div>
                <Card.Body className="p-5 d-flex flex-column">
                  <Card.Title className="h4 fw-bold mb-3">{project.title}</Card.Title>
                  <Card.Text className="flex-grow-1 mb-4 text-muted">{project.description}</Card.Text>
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} className="tech-badge px-3 py-2">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button 
                    variant="primary" 
                    href={project.demo} 
                    target="_blank" 
                    className="btn-primary-custom w-100 mt-auto"
                  >
                    Live Demo →
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
        <div className="text-center mt-5">
          <Button variant="outline-primary" size="lg" className="btn-outline-primary-custom px-5">
            View GitHub
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Projects;

