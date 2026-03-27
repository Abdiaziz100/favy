import React, { useState, useEffect } from 'react';
import { Container, Button } from 'react-bootstrap';

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const texts = [
    'Full-Stack Developer',
    'React Native Expert',
    'Flask & SQL Specialist',
    'UI/UX Designer'
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (charIndex < texts[textIndex].length) {
        setCharIndex(charIndex + 1);
      } else if (charIndex === texts[textIndex].length) {
        setTimeout(() => {
          if (textIndex === texts.length - 1) {
            setTextIndex(0);
          } else {
            setTextIndex(textIndex + 1);
          }
          setCharIndex(0);
        }, 1500);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [charIndex, textIndex]);

  return (
    <section id="home" className="min-vh-100 d-flex align-items-center" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'}}>
      <Container className="text-center text-white position-relative">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <h1 className="display-3 fw-bold mb-4 animate-fade-in" data-aos="fade-up">
          Hi, I'm <span className="gradient-text">Abdiaziz Mahat Ali</span>
        </h1>
        <h2 className="display-5 mb-4 typewriter-container" data-aos="fade-up" data-aos-delay="200">
          I'm a{' '}
          <span className="typewriter-text">
            {texts[textIndex].slice(0, charIndex)}
            <span className="cursor">|</span>
          </span>
        </h2>
        <p className="lead mb-5 max-w-lg mx-auto opacity-90" data-aos="fade-up" data-aos-delay="400">
          Crafting exceptional digital experiences with React, Flask, and modern technologies.
        </p>
        <div className="d-flex flex-column flex-md-row gap-3 justify-content-center" data-aos="fade-up" data-aos-delay="600">
          <Button variant="light" size="lg" className="px-5 py-3 fw-semibold hero-btn">
            View My Work
          </Button>
          <Button variant="outline-light" size="lg" className="px-5 py-3 fw-semibold hero-btn">
            Download CV
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

