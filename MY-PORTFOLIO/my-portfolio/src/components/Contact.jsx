import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';

const Contact = () => {
  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'stevenqoriyowk@gmail.com',
      link: 'mailto:stevenqoriyowk@gmail.com'
    },
    {
      icon: '💻',
      title: 'GitHub',
      value: 'github.com/Abdiaziz100',
      link: 'https://github.com/Abdiaziz100'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'Abdiaziz Mahat Ali',
      link: 'https://www.linkedin.com/in/abdiaziz-mahat-ali-9b85913a4'
    },
    {
      icon: '📱',
      title: 'WhatsApp',
      value: '+254758650500',
      link: 'https://wa.me/254758650500'
    }
  ];

  return (
    <section id="contact" className="py-5 glass-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="gradient-text mb-3">Get In Touch</h2>
          <p className="lead opacity-90 max-w-lg mx-auto">
            I'm currently open for exciting opportunities. 
            Let's discuss your next project!
          </p>
        </div>

        <Row className="justify-content-center">
          <Col lg={8}>
            <Row>
              {contactInfo.map((contact, index) => (
                <Col md={6} key={index} className="mb-4">
                  <Card className="glass-card h-100 hover-scale border-0 shadow-lg">
                    <Card.Body className="text-center p-4">
                      <div className="contact-icon mb-3" style={{fontSize: '3rem'}}>
                        {contact.icon}
                      </div>
                      <Card.Title className="h5 fw-bold mb-2">{contact.title}</Card.Title>
                      <Card.Text className="lead mb-3">{contact.value}</Card.Text>
                      <Button 
                        variant="outline-primary" 
                        href={contact.link}
                        target="_blank"
                        className="w-100"
                      >
                        Connect
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <div className="text-center mt-5">
          <p className="opacity-70">
            Ready to start a project together? <br />
            <strong>I'll respond within 24 hours.</strong>
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Contact;

