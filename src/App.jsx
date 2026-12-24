import { useState } from 'react'
import './App.css'
import Doctor from './Doctor'
import Appointment from './Appointment'
import { Link } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import Login from './Login'
import Register from './Register'
import PatientDashboard from './PatientDashboard'
import AdminDashboard from './AdminDashboard'
import { HeartPulse, Smile, Brain } from 'lucide-react'

function App() {
  const [selectedDoctor, setSelectedDoctor] = useState('')

  function handleBookAppointment(doctorName) {
    setSelectedDoctor(doctorName)

    document
      .getElementById('appointment')
      .scrollIntoView({ behavior: 'smooth' })
  }

  async function handleContactSubmit(e) {
    e.preventDefault()

    const form = e.target

    const contactData = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      subject: form.elements.subject.value,
      message: form.elements.message.value
    }

    try {
      const response = await fetch(
        'http://localhost:8080/api/contact/messages',
        
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(contactData)
        }
      )

      console.log("Contact API response:", response.status)

      if (!response.ok) {
        throw new Error('Unable to send message')
      }

      alert('Thank you! Your message has been submitted successfully.')
      form.reset()

    } catch (error) {
      console.error('Contact form error:', error)
      alert('Unable to send message. Please try again.')
    }
  }

  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/patient-dashboard" element={<PatientDashboard />} />

      <Route path="/admin-dashboard" element={<AdminDashboard />} />

      <Route
        path="/"
        element={
          <div className="app">

            {/* Navigation Bar */}
            <nav className="navbar">
              <h2 className="logo">
                HealthCare<span>+</span>
              </h2>

              <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                <a href="#doctors">Doctors</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
              </div>

              <div className="auth-links">
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </div>
            </nav>

            {/* Hero Section */}
            <section className="hero" id="home">

              <div className="hero-content">
                <p className="hero-tag">
                  WELCOME TO HEALTHCARE+
                </p>

                <h1>
                  Your Health Is Our <span>Priority</span>
                </h1>

                <p className="hero-description">
                  Quality healthcare, experienced doctors and
                  compassionate care — all in one place.
                </p>

                <a className="hero-button" href="#appointment">
                  Book Your Appointment
                </a>
              </div>

              <div className="hero-visual">
                <img
                  src="/images/doctor.png"
                  alt="Healthcare Doctor"
                  className="hero-doctor-image"
                />
              </div>

            </section>

            {/* Services Section */}
            <section className="services" id="services">

              <div className="services-heading">
                <p className="section-tag">OUR SPECIALITIES</p>

                <h2>Healthcare Services We Provide</h2>

                <p className="services-description">
                  Comprehensive medical care with experienced
                  specialists to support your healthier life.
                </p>
              </div>

              <div className="service-container">

                <div className="service-card">
                  <div className="service-icon heart-icon">
                    <HeartPulse />
                  </div>
                  <span className="service-number">01</span>
                  <h3>Cardiology</h3>
                  <p>
                    Expert heart care, diagnosis and treatment
                    to keep your heart healthy.
                  </p>
                  <span className="service-link">Specialist Care →</span>
                </div>

                <div className="service-card">
                  <div className="service-icon dental-icon">
                    <Smile />
                  </div>
                  <span className="service-number">02</span>
                  <h3>Dental Care</h3>
                  <p>
                    Complete dental checkups and treatments
                    for a healthy and beautiful smile.
                  </p>
                  <span className="service-link">Specialist Care →</span>
                </div>

                <div className="service-card">
                  <div className="service-icon brain-icon">
                    <Brain />
                  </div>
                  <span className="service-number">03</span>
                  <h3>Neurology</h3>
                  <p>
                    Specialised care for brain, nerves
                    and neurological conditions.
                  </p>
                  <span className="service-link">Specialist Care →</span>
                </div>

              </div>
            </section>

            {/* Doctors Section */}
            <section className="doctors" id="doctors">

              <p className="section-tag">OUR SPECIALISTS</p>

              <h2>Meet Our Doctors</h2>

              <div className="doctor-container">

                <Doctor
                  name="Dr. Rahul Sharma"
                  specialization="Cardiologist"
                  qualification="MBBS, MD (Cardiology)"
                  experience="10 Years"
                  rating="4.8"
                  reviews="120"
                  fee="700"
                  image="/images/doctor1.jpeg"
                  onBookClick={handleBookAppointment}
                />

                <Doctor
                  name="Dr. Priya Patil"
                  specialization="Dermatology"
                  qualification="MBBS"
                  experience="8 Years"
                  rating="4.9"
                  reviews="95"
                  fee="500"
                  image="/images/doctor2.png"
                  onBookClick={handleBookAppointment}
                />

              </div>
            </section>

            {/* Appointment Section */}
            <section id="appointment">
              <Appointment
                selectedDoctor={selectedDoctor}
                setSelectedDoctor={setSelectedDoctor}
              />
            </section>

            {/* About Section */}
            <section className="healthcare-about" id="about">

              <div className="about-image">
                <img
                  src="/images/about.jpeg"
                  alt="Healthcare professional"
                />
              </div>

              <div className="about-content">
                <p className="section-tag">ABOUT HEALTHCARE+</p>

                <h2>
                  Caring For Your Health,
                  <span>Every Step Of The Way</span>
                </h2>

                <p className="about-description">
                  At HealthCare+, we make healthcare simple and accessible.
                  Our platform helps patients connect with doctors, book
                  appointments and manage their healthcare journey with ease.
                </p>

                <div className="about-highlights">

                  <div className="about-highlight">
                    <h3>01</h3>
                    <h4>Quality Care</h4>
                    <p>Patient-focused healthcare services.</p>
                  </div>

                  <div className="about-highlight">
                    <h3>02</h3>
                    <h4>Easy Booking</h4>
                    <p>Simple and convenient appointments.</p>
                  </div>

                  <div className="about-highlight">
                    <h3>03</h3>
                    <h4>Trusted Doctors</h4>
                    <p>Connect with dedicated specialists.</p>
                  </div>

                </div>
              </div>

            </section>

            {/* Contact Section */}
            <section className="contact-section" id="contact">

              <div className="contact-heading">
                <p className="section-tag">GET IN TOUCH</p>
                <h2>Contact <span>HealthCare+</span></h2>
                <p>
                  Have questions or need assistance?
                  We are here to help you.
                </p>
              </div>

              <div className="contact-container">

                <div className="contact-info">
                  <h3>Let's Connect</h3>

                  <div className="contact-item">
                    <h4>Address</h4>
                    <p>HealthCare+ Medical Center, Pune, Maharashtra</p>
                  </div>

                  <div className="contact-item">
                    <h4>Phone</h4>
                    <p>+91 0000000000</p>
                  </div>

                  <div className="contact-item">
                    <h4>Email</h4>
                    <p>contact@healthcareplus.com</p>
                  </div>

                  <div className="contact-item">
                    <h4>Working Hours</h4>
                    <p>Monday - Saturday: 9 AM - 6 PM</p>
                  </div>
                </div>

                <div className="contact-form">
                  <h3>Send Us a Message</h3>

                  <form onSubmit={handleContactSubmit}>

                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                    />

                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      required
                    />

                    <textarea
                      name="message"
                      placeholder="Your Message"
                      rows="5"
                      required
                    ></textarea>

                    <button type="submit">
                      Send Message
                    </button>

                  </form>
                </div>

              </div>
            </section>

            {/* Footer */}
            <footer className="footer">
              <h2>HealthCare+</h2>

              <div className="footer-bottom">
                <p>© 2026 HealthCare+. All Rights Reserved.</p>
                <p>Designed & Developed by Vaishnavi Godbharle.</p>
              </div>
            </footer>

          </div>
        }
      />

    </Routes>
  )
}

export default App
