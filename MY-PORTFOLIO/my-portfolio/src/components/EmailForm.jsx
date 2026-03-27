import React, { useState } from 'react';
import { Container, Form, Button, Alert, Row, Col } from 'react-bootstrap';

const EmailForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await emailjs.sendForm(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        e.target,
        'YOUR_PUBLIC_KEY'
      );
      
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus('error');
    }
    
    setLoading(false);
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8} xl={6}>
          <div className="glass-card p-5">
            <h3 className="gradient-text mb-4 text-center">Send Me a Message</h3>
            
            {status === 'success' && (
              <Alert variant="success" className="text-center mb-4">
                🎉 Message sent successfully! I'll reply within 24 hours.
              </Alert>
            )}
            
            {status === 'error' && (
              <Alert variant="danger" className="text-center mb-4">
                Something went wrong. Please try WhatsApp or email directly.
              </Alert>
            )}
            
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6} className="mb-4">
                  <Form.Group>
                    <Form.Label className="fw-semibold">Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-control-custom"
                      placeholder="Your Name"
                    />
                  </Form.Group>
                </Col>
                <Col md={6} className="mb-4">
                  <Form.Group>
                    <Form.Label className="fw-semibold">Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-control-custom"
                      placeholder="your@email.com"
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Subject</Form.Label>
                <Form.Control
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-control-custom"
                  placeholder="Job opportunity, collaboration, etc."
                />
              </Form.Group>
              
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-control-custom"
                  placeholder="Tell me about your project..."
                />
              </Form.Group>
              
              <Button 
                type="submit" 
                className="btn-primary-custom w-100 py-3"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </Form>
            
            <div className="text-center mt-4">
              <p className="opacity-75 mb-0">
                Or contact me directly via:
                <br />
                📱 WhatsApp <strong>+254 758 650500</strong>
              </p>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default EmailForm;

