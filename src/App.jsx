import React, { useState, useEffect } from 'react';
import heroImage from './image/1.jpeg';
import logo from './image/gallary/logo.png';

// Import Gallery Images
import g1 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.25 PM (1).jpeg';
import g2 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.25 PM (2).jpeg';
import g3 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.25 PM.jpeg';
import g4 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.26 PM (1).jpeg';
import g5 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.26 PM.jpeg';
import g6 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.27 PM (1).jpeg';
import g7 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.27 PM (2).jpeg';
import g8 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.27 PM.jpeg';
import g9 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.28 PM (1).jpeg';
import g10 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.28 PM.jpeg';
import g11 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.29 PM (1).jpeg';
import g12 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.29 PM.jpeg';
import g13 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.30 PM (1).jpeg';
import g14 from './image/gallary/WhatsApp Image 2026-04-24 at 10.29.30 PM.jpeg';

// Import Gallery Videos
import v1 from './image/gallary/video 1.mp4';
import v2 from './image/gallary/video 2.mp4';
import { 
  BookOpen, 
  Users, 
  Trophy, 
  Clock, 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  Star,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const courses = [
    {
      title: "Science & Innovation",
      desc: "Advanced STEM curriculum with state-of-the-art laboratory access.",
      icon: <BookOpen className="w-6 h-6" />,
      img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800",
      color: "#6366f1"
    },
    {
      title: "Arts & Humanities",
      desc: "Nurturing creativity through world-class art and literature programs.",
      icon: <Star className="w-6 h-6" />,
      img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
      color: "#ec4899"
    },
    {
      title: "Elite Sports",
      desc: "Professional coaching in multiple disciplines with olympic-grade facilities.",
      icon: <Trophy className="w-6 h-6" />,
      img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800",
      color: "#8b5cf6"
    }
  ];

  const teachers = [
    { name: "JUWEL IMDADUL FARUK", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/f95b864feafa8e2819a8417b0f59b383.jpg" },
    { name: "ILIAS KHAN", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/f26f3439aa89762d2667d2ce785243f8.jpg" },
    { name: "HAZERA KHATUN", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/3f348fc5b475c97bd6b86252a33f6b50.png" },
    { name: "ENIARA KHATUN", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/91a2435ab8865971ea2249f96d37b7fb.jpg" },
    { name: "SANIDUL ISLAM", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/dbd410f76f1f7fc1cd853642e65b77f3.png" },
    { name: "MIZANUR RAHMAN", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/d9f69eb524d4909a7a3d87ce8b5a6e86.jpg" },
    { name: "NASIR IKBAL TALUKDER", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/9c7e347625fc1b2365c10889349a645f.png" },
    { name: "KHAIRUL ISLAM", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/6f4bfb108a2ae61b45c1eac7175bd11c.png" },
    { name: "MOHIR UDDIN", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/5c68415c4437496f34b298a6e3a2d80a.png" },
    { name: "HABIBUL HOQUE", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/6cda00c06f89d4ca7c131a63c5384106.png" },
    { name: "KHALIDA JESMIN", role: "Admin", img: "https://tndmodel.com/uploads/images/staff/f3a2ac3a0fa03c8cb8e261fb4876a4ee.png" }
  ];

  const galleryItems = [
    { type: 'image', src: g1, title: "Campus Life" },
    { type: 'image', src: g2, title: "Science Lab" },
    { type: 'image', src: g3, title: "Cultural Event" },
    { type: 'image', src: g4, title: "Sports Day" },
    { type: 'image', src: g5, title: "Classroom" },
    { type: 'image', src: g6, title: "Student Activity" },
    { type: 'image', src: g7, title: "Annual Meet" },
    { type: 'image', src: g8, title: "Library" },
    { type: 'image', src: g9, title: "Workshop" },
    { type: 'image', src: g10, title: "Award Ceremony" },
    { type: 'image', src: g11, title: "Field Trip" },
    { type: 'image', src: g12, title: "Exhibition" },
    { type: 'image', src: g13, title: "Morning Assembly" },
    { type: 'image', src: g14, title: "Graduation" },
  ];

  const featuredVideos = [
    { src: v1, title: "Sports" },
    { src: v2, title: "School Highlight" }
  ];

  const stats = [
    { label: "Students", value: "2500+", icon: <Users /> },
    { label: "Expert Faculty", value: "150+", icon: <BookOpen /> },
    { label: "Awards Won", value: "450+", icon: <Trophy /> },
    { label: "Campus Size", value: "50 Acres", icon: <MapPin /> },
  ];

  const events = [
    { title: "Annual Science Fair", desc: "Showcasing student innovations in robotics and sustainable tech." },
    { title: "Inter-School Sports Meet", desc: "A week-long celebration of athletic excellence and sportsmanship." },
    { title: "Cultural Excellence Awards", desc: "Honoring outstanding achievements in music, dance, and fine arts." },
    { title: "Parent-Teacher Symposium", desc: "Collaborative session focused on student development strategies." }
  ];

  const news = [
    { title: "State Robotics Champions", img: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=800", desc: "Our students secured the first position in the regional robotics competition." },
    { title: "New AI Lab Inaugurated", img: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800", desc: "A state-of-the-art AI and Machine Learning lab is now open for senior secondary students." },
    { title: "Literary Fest Success", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800", desc: "Celebrating the creative voices of our academy in a week-long literary celebration." }
  ];

  const faqs = [
    {
      q: "Comprehensive Education Focus",
      a: "TND Model Academy in Aditpur is committed to providing a comprehensive senior secondary education that balances academics, personal growth, and social responsibility. We offer science, commerce, and arts streams, empowering students with knowledge, skills, and values to excel in higher education and life."
    },
    {
      q: "Modern Learning Environment",
      a: "At TND Model Academy, Aditpur, students experience a modern learning environment equipped with smart classrooms, well-stocked libraries, and fully equipped laboratories. We integrate technology into our teaching methods to prepare students for competitive exams and future careers."
    },
    {
      q: "Holistic Student Development",
      a: "TND Model Academy focuses on nurturing well-rounded individuals by combining rigorous academic programs with extracurricular activities such as sports, arts, and community service. Our school environment promotes leadership, teamwork, and ethical values."
    },
    {
      q: "Community & Values-Driven",
      a: "Located in Aditpur, TND Model Academy prides itself on fostering a community of learners grounded in respect, integrity, and excellence. We strive to build responsible citizens who contribute positively to society, instilling moral values alongside high academic standards."
    },
    {
      q: "Preparing for the Future",
      a: "TND Model Academy (Senior Secondary School) in Aditpur equips students with the knowledge, skills, and mindset required for success in higher education and professional life. We emphasize academic excellence, competitive exam preparation, and soft skills development."
    }
  ];

  const [activeFaq, setActiveFaq] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const navItems = ['Home', 'Staff', 'Events', 'About Us', 'Gallery', 'News', 'Academy Portal', 'Contact Us'];

  return (
    <div className="app" id="home">
      {/* Dynamic Background Elements */}
      <div className="live-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <div className="logo-container">
            <img src={logo} alt="T.N.D Model Academy Logo" className="school-logo" />
            <div className="logo-full">
              T.N.D MODEL ACADEMY
              <span className="logo-subtext">(SENIOR SECONDARY SCHOOL), ADITPUR</span>
              <div className="logo-contact-info">
                <span><Mail className="w-3 h-3" /> tndmodelacademy@gmail.com</span>
                <span><Phone className="w-3 h-3" /> +91 8638287902</span>
              </div>
            </div>
          </div>
          <div className="main-nav-wrapper">
            <div className="main-nav" onMouseLeave={() => setHoveredItem(null)}>
              {navItems.map((item) => {
                const id = item === 'About Us' ? 'programs' : item.toLowerCase().replace(' ', '');
                return (
                  <a 
                    key={item} 
                    href={item === 'Academy Portal' ? '#portal' : `#${id}`}
                    className="nav-link"
                    onMouseEnter={() => setHoveredItem(item)}
                  >
                    {item}
                    {hoveredItem === item && (
                      <motion.div
                        layoutId="nav-pill"
                        className="nav-pill"
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30
                        }}
                      />
                    )}
                  </a>
                );
              })}
              <a href="#admission" className="highlight">Online Admission</a>
              <a href="https://tndmodel.com/authentication" target="_blank" rel="noopener noreferrer" className="login-btn">Login</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section removed per user request */}

      {/* Stats Section removed per user request */}

      {/* Video Background Section */}
      <section id="about" className="video-background-section">
        <div className="video-overlay"></div>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="bg-video"
        >
          <source src={v2} type="video/mp4" />
        </video>
        <div className="video-content-overlay">
          {/* Content can be added here if needed */}
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="programs">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Explore Programs</span>
            <h2 className="section-title">Academic Excellence</h2>
          </div>
          <div className="programs-grid">
            {courses.map((course, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="program-card glass-card"
              >
                <div className="program-img-wrapper">
                  <img src={course.img} alt={course.title} />
                  <div className="program-icon-float" style={{ background: course.color }}>
                    {course.icon}
                  </div>
                </div>
                <div className="program-info">
                  <h3>{course.title}</h3>
                  <p>{course.desc}</p>
                  <a href="#" className="learn-more">Learn More <ChevronRight className="w-4 h-4" /></a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Mark Your Calendar</span>
            <h2 className="section-title">Upcoming School Events</h2>
          </div>
          <div className="events-grid">
            {events.map((event, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="event-card glass-card"
              >
                <div className="event-content">
                  <h3>{event.title}</h3>
                  <p>{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="news">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Stay Updated</span>
            <h2 className="section-title">Latest School News</h2>
          </div>
          <div className="news-grid">
            {news.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="news-card glass-card"
              >
                <div className="news-img-wrapper">
                  <img src={item.img} alt={item.title} />
                </div>
                <div className="news-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <a href="#" className="read-more">Read Full Story <ArrowRight className="w-4 h-4" /></a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Portal Section */}
      <section id="portal" className="portal">
        <div className="container">
          <div className="section-header-centered">
            <span className="section-subtitle">Student Resources</span>
            <h2 className="section-title">Academic Portal</h2>
          </div>
          <div className="portal-grid">
            {[
              { title: "Admit Card", icon: <CheckCircle2 className="w-8 h-8" />, desc: "Download your official examination admit cards." },
              { title: "Exam Results", icon: <Trophy className="w-8 h-8" />, desc: "Access and print your academic performance results." },
              { title: "Certificates", icon: <Star className="w-8 h-8" />, desc: "Request and download your course certificates." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10, scale: 1.02 }}
                className="portal-card glass-card"
              >
                <div className="portal-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="portal-status">Coming Soon</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Section */}
      <section id="staff" className="staff">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Team</span>
            <h2 className="section-title">Professional Staff Members</h2>
          </div>
          <div className="staff-grid">
            {teachers.map((teacher, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="teacher-card glass-card"
              >
                <div className="staff-img-wrapper">
                  <img src={teacher.img} alt={teacher.name} />
                </div>
                <div className="staff-info">
                  <h3>{teacher.name}</h3>
                  <p>{teacher.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery">
        <div className="container">
          <div className="section-header-centered">
            <span className="section-subtitle">Visual Journey</span>
            <h2 className="section-title">Life at T.N.D Model Academy</h2>
          </div>

          <div className="featured-videos">
            {featuredVideos.map((video, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="featured-video-card glass-card"
              >
                <video controls muted loop autoPlay playsInline>
                  <source src={video.src} type="video/mp4" />
                </video>
                <div className="video-title">{video.title}</div>
              </motion.div>
            ))}
          </div>

          <div className="gallery-grid">
            {galleryItems.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="gallery-item glass-card"
              >
                {item.type === 'image' ? (
                  <img src={item.src} alt={item.title} loading="lazy" />
                ) : (
                  <video 
                    controls 
                    muted 
                    loop 
                    autoPlay
                    playsInline 
                    className="gallery-video"
                  >
                    <source src={item.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
                {/* Overlay removed per user request */}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq">
        <div className="container">
          <div className="section-header-centered">
            <span className="section-subtitle">Common Questions</span>
            <h2 className="section-title">Institutional Overview & FAQ</h2>
          </div>
          
          <div className="faq-grid">
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <motion.div 
                  key={i}
                  className={`faq-item glass-card ${activeFaq === i ? 'active' : ''}`}
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <div className="faq-question">
                    <h3>{faq.q}</h3>
                    <div className="faq-icon">
                      <ChevronRight className={`w-5 h-5 transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="faq-sidebar">
              <AnimatePresence mode="wait">
                {activeFaq !== null ? (
                  <motion.div 
                    key="answer"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="info-card glass-card active-answer-card"
                  >
                    <div className="answer-header">
                      <div className="answer-badge">Institutional Insights</div>
                      <h3>{faqs[activeFaq].q}</h3>
                    </div>
                    <div className="answer-body">
                      <p>{faqs[activeFaq].a}</p>
                    </div>
                    <button className="back-to-mission" onClick={() => setActiveFaq(null)}>
                      <ChevronRight className="w-4 h-4 rotate-180" /> View Mission
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="mission"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="info-card glass-card"
                  >
                    <h3>Our Mission</h3>
                    <p>T.N.D Model Academy is dedicated to nurturing future leaders through academic rigor, ethical values, and holistic development. Our commitment to excellence ensures every student reaches their full potential.</p>
                    <div className="info-stats">
                      <div className="info-stat-item">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        <span>Holistic Learning</span>
                      </div>
                      <div className="info-stat-item">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        <span>Expert Mentorship</span>
                      </div>
                      <div className="info-stat-item">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        <span>Global Standards</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contactus" className="cta">
        <div className="container">
          <div className="cta-content glass-card">
            <h2>Ready to Start Your Journey?</h2>
            <p>Join T.N.D MODEL ACADEMY (SENIOR SECONDARY SCHOOL) today and take the first step towards a bright and successful future in Aditpur.</p>
            <div className="cta-contact">
              <span className="contact-item"><Mail className="w-5 h-5" /> tndmodelacademy@gmail.com</span>
              <span className="contact-item"><Phone className="w-5 h-5" /> +91 8638287902</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="logo-full">
              T.N.D MODEL ACADEMY (SENIOR SECONDARY SCHOOL), ADITPUR
            </div>
            <p>Inspiring minds, building character, and shaping futures since 1998.</p>
            <div className="social-links">
              <a href="https://www.facebook.com/share/1LFSds67za/" target="_blank" rel="noopener noreferrer" className="facebook"><Facebook /></a>
              <a href="#" className="twitter"><Twitter /></a>
              <a href="#" className="instagram"><Instagram /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#faculty">Faculty</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Aditpur, Senior Secondary Campus, NY 10001</span>
            </div>
            <div className="contact-item">
              <Phone className="w-5 h-5 text-primary" />
              <span>+91 8638287902</span>
            </div>
            <div className="contact-item">
              <Mail className="w-5 h-5 text-primary" />
              <span>tndmodelacademy@gmail.com</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 T.N.D MODEL ACADEMY (SENIOR SECONDARY SCHOOL). All rights reserved.</p>
          <div className="developer-credit">
            Created By <a href="https://www.linkzen.in/" target="_blank" rel="noopener noreferrer">LinkZen Technology And Research Centre</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
