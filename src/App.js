import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { 
  FaCalculator, 
  FaFileInvoiceDollar, 
  FaChartLine, 
  FaUsers, 
  FaAward, 
  FaClock,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaStar
} from 'react-icons/fa';

import './App.css';
import logo from './RCFiscal_Logo.png';

function App() {
  const [animatedStats, setAnimatedStats] = useState({
    years: 0,
    clients: 0,
    cases: 0
  });

  // Animated counter effect
  useEffect(() => {
    const animateValue = (start, end, duration, key) => {
      const startTime = performance.now();
      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(start + (end - start) * progress);
        
        setAnimatedStats(prev => ({ ...prev, [key]: value }));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateValue(0, 22, 2000, 'years');
          animateValue(0, 2500, 2500, 'clients');
          animateValue(0, 15000, 3000, 'cases');
          observer.disconnect();
        }
      });
    });

    const statsElement = document.querySelector('.stats');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: FaCalculator,
      title: "Déclarations de revenus",
      description: "Préparation complète de vos déclarations fiscales personnelles et corporatives avec optimisation maximale.",
      link: "#"
    },
    {
      icon: FaFileInvoiceDollar,
      title: "Planification fiscale",
      description: "Stratégies personnalisées pour minimiser votre fardeau fiscal et maximiser vos économies.",
      link: "#"
    },
    {
      icon: FaChartLine,
      title: "Services comptables",
      description: "Tenue de livres, états financiers et conseils comptables pour entreprises de toutes tailles.",
      link: "#"
    }
  ];

  const testimonials = [
    {
      text: "Service exceptionnel depuis 15 ans. Leur expertise nous fait économiser des milliers chaque année.",
      client: "Marie L.",
      stars: 5
    },
    {
      text: "Professionnels, fiables et toujours disponibles. Je recommande sans hésitation.",
      client: "Jean-Pierre D.",
      stars: 5
    },
    {
      text: "Grâce à leur planification fiscale, j'ai pu optimiser mes investissements efficacement.",
      client: "Sophie M.",
      stars: 5
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Helmet>
        <title>rc fiscal - Services Fiscaux Professionnels - 22 ans d'expertise à Châteauguay</title>
        <meta name="description" content="Services fiscaux et comptables professionnels à Châteauguay. 22 ans d'expérience, plus de 2500 clients satisfaits. Déclarations, planification fiscale et comptabilité." />
        <meta name="keywords" content="fiscaliste, comptable, Châteauguay, déclaration revenus, planification fiscale" />
      </Helmet>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <a href="#" className="logo"><img src={logo} alt="rc fiscal" className="logo-img" /></a>
          <nav>
            <ul className="nav-links">
              <li><a href="#services" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a></li>
              <li><a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>À propos</a></li>
              <li><a href="#testimonials" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}>Témoignages</a></li>
              <li><a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li>
            </ul>
          </nav>
          <a href="tel:+15144567890" className="phone-cta">
            <FaPhone style={{ marginRight: '8px' }} />
            (514) 456-7890
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <motion.section 
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-content">
          <div className="hero-grid">
            <div className="hero-text">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                22 ans d'expertise fiscale à votre service
              </motion.h1>
              <motion.p 
                className="subtitle"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Maximisez vos économies fiscales avec nos services professionnels à Châteauguay
              </motion.p>
              <motion.div 
                className="hero-ctas"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
                  Consultation gratuite
                </a>
                <a href="#services" className="btn-secondary" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>
                  Nos services
                </a>
              </motion.div>
              <motion.div 
                className="trust-indicators"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <div className="trust-item">
                  <span className="trust-number">22</span>
                  <span className="trust-label">Années d'expérience</span>
                </div>
                <div className="trust-item">
                  <span className="trust-number">2500+</span>
                  <span className="trust-label">Clients satisfaits</span>
                </div>
                <div className="trust-item">
                  <span className="trust-number">15000+</span>
                  <span className="trust-label">Dossiers traités</span>
                </div>
              </motion.div>
            </div>
            <motion.div 
              className="hero-image"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              {/* Placeholder for professional office image */}
              <div style={{
                width: '100%',
                height: '400px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '18px'
              }}>
                Photo du bureau professionnel
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section 
        id="services" 
        className="services"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="section-header">
            <h2>Nos Services Professionnels</h2>
            <p className="body-text">Des solutions fiscales complètes adaptées à vos besoins</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <div className="service-icon">
                  <service.icon />
                </div>
                <h3>{service.title}</h3>
                <p className="body-text">{service.description}</p>
                <a href={service.link} className="service-link">En savoir plus →</a>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        className="stats"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">
                <FaAward />
              </div>
              <span className="stat-number">{animatedStats.years}</span>
              <span className="stat-label">Années d'expérience</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaUsers />
              </div>
              <span className="stat-number">{animatedStats.clients.toLocaleString()}</span>
              <span className="stat-label">Clients satisfaits</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaFileInvoiceDollar />
              </div>
              <span className="stat-number">{animatedStats.cases.toLocaleString()}</span>
              <span className="stat-label">Dossiers traités</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaClock />
              </div>
              <span className="stat-number">24h</span>
              <span className="stat-label">Délai de réponse</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section 
        id="about" 
        className="about"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <div style={{
                width: '100%',
                height: '400px',
                background: '#e9ecef',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6c757d',
                fontSize: '16px'
              }}>
                Photo de l'équipe professionnelle
              </div>
              <div className="experience-badge">
                <span className="experience-years">22</span>
                <span className="experience-text">ans</span>
              </div>
            </div>
            <div className="about-content">
              <h2>Votre partenaire fiscal de confiance</h2>
              <div className="teal-divider"></div>
              <p className="body-text">
                Depuis plus de deux décennies, notre équipe d'experts fiscaux accompagne 
                les particuliers et entreprises de Châteauguay dans l'optimisation de leur 
                situation fiscale.
              </p>
              <p className="body-text">
                Notre approche personnalisée et notre connaissance approfondie de la 
                fiscalité québécoise et canadienne nous permettent de vous offrir des 
                solutions sur mesure qui maximisent vos économies.
              </p>
              <ul style={{ marginTop: '24px', paddingLeft: '20px' }}>
                <li className="body-text">Expertise certifiée et mise à jour continue</li>
                <li className="body-text">Service personnalisé et confidentiel</li>
                <li className="body-text">Disponibilité toute l'année</li>
                <li className="body-text">Tarifs transparents et compétitifs</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        id="testimonials" 
        className="testimonials"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="section-header">
            <h2>Ce que disent nos clients</h2>
            <p className="body-text">La satisfaction de nos clients est notre priorité</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                className="testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="stars">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <p className="client-name">- {testimonial.client}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="cta-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <h2>Prenez rendez-vous aujourd'hui</h2>
          <p>Consultation gratuite pour évaluer vos besoins fiscaux</p>
          <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
            Réserver ma consultation
          </a>
          <a href="tel:+15144567890" className="cta-phone">
            <FaPhone style={{ marginRight: '8px' }} />
            (514) 456-7890
          </a>
        </div>
      </motion.section>

      {/* Contact/Footer Section */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>Contact</h3>
              <p>
                <FaMapMarkerAlt style={{ marginRight: '8px' }} />
                123 Boulevard Saint-Jean<br />
                Châteauguay, QC J6K 3C4
              </p>
              <p>
                <FaPhone style={{ marginRight: '8px' }} />
                <a href="tel:+15144567890">(514) 456-7890</a>
              </p>
              <p>
                <FaEnvelope style={{ marginRight: '8px' }} />
                <a href="mailto:info@fiscalpro-chateauguay.ca">info@fiscalpro-chateauguay.ca</a>
              </p>
            </div>
            <div className="footer-section">
              <h3>Heures d'ouverture</h3>
              <p>Lundi - Vendredi: 9h00 - 17h00</p>
              <p>Samedi: 9h00 - 12h00</p>
              <p>Dimanche: Sur rendez-vous</p>
              <p style={{ marginTop: '16px', fontSize: '14px', opacity: '0.8' }}>
                *Heures étendues durant la saison fiscale
              </p>
            </div>
            <div className="footer-section">
              <h3>Services</h3>
              <p><a href="#">Déclarations de revenus</a></p>
              <p><a href="#">Planification fiscale</a></p>
              <p><a href="#">Services comptables</a></p>
              <p><a href="#">Consultation d'entreprise</a></p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 FiscalPro Châteauguay. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;