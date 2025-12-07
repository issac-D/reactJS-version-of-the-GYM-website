import React from 'react';
import { Link } from 'react-router-dom';
import '../../assets/styles/landing.css';
import { 
  FaDumbbell, FaRunning, FaFistRaised, FaHotTub, FaCheck, FaTimes, 
  FaCogs, FaChild, FaEnvelope, FaMapMarkerAlt, FaPhone
} from 'react-icons/fa';

const Landing = () => {
  return (
    <div className="landing-page">
      
      {/* Hero Section */}
      <section id="home" className="hero d-flex align-items-center">
        <div className="hero-overlay"></div>
        <div className="container text-center hero-content">
          <h1 className="display-3 fw-bold">Build Your <span className="text-highlight">Dream Body</span></h1>
          <p className="lead mb-4 text-white-50">State of the art equipment, expert trainers, and a community that supports your goals.</p>
          <a href="#pricing" className="btn btn-info btn-lg fw-bold px-5">Join Now</a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h2 className="fw-bold mb-3">About Us</h2>
              <p className="text-muted">At DBU-Gym, we believe fitness is not just a hobby, but a lifestyle. We have helped thousands of members achieve their physical and mental potential.</p>
              <div className="mt-4">
                <div className="d-flex align-items-center mb-3">
                  <FaCheck className="text-highlight me-2" /> <span>Certified Trainers</span>
                </div>
                <div className="d-flex align-items-center">
                  <FaCheck className="text-highlight me-2" /> <span>Modern Equipment</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                className="img-fluid rounded-4 shadow-lg hover-scale" 
                alt="Gym Trainer" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Apparatus Section (Fixed: Now has 6 cards) */}
      <section id="apparatus" className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">World-Class Apparatus</h2>
            <p className="text-muted">Train with the best equipment industry standards have to offer.</p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="apparatus-card">
                <div className="app-icon"><FaDumbbell /></div>
                <h3>Free Weights</h3>
                <p className="text-muted">Dumbbells up to 150lbs, Olympic barbells, and calibrated plates.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="apparatus-card">
                <div className="app-icon"><FaRunning /></div>
                <h3>Cardio Zone</h3>
                <p className="text-muted">Latest treadmills, stair masters, and rowers with screens.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="apparatus-card">
                <div className="app-icon"><FaCogs /></div>
                <h3>Cable Machines</h3>
                <p className="text-muted">Functional trainers to target every muscle group safely.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="apparatus-card">
                <div className="app-icon"><FaChild /></div>
                <h3>Calisthenics</h3>
                <p className="text-muted">Pull-up bars and dip stations for bodyweight mastery.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="apparatus-card">
                <div className="app-icon"><FaFistRaised /></div>
                <h3>Combat Zone</h3>
                <p className="text-muted">Heavy bags and a boxing ring for high-intensity conditioning.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="apparatus-card">
                <div className="app-icon"><FaHotTub /></div>
                <h3>Recovery</h3>
                <p className="text-muted">Massage guns and saunas for post-workout care.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section (Fixed: Added Day Pass) */}
      <section id="pricing" className="section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Choose Your Plan</h2>
          </div>

          <div className="row g-4 justify-content-center">
            
            {/* Day Pass */}
            <div className="col-lg-4 col-md-6">
              <div className="pricing-card h-100">
                <h3>Day Pass</h3>
                <div className="price">$15<span>/day</span></div>
                <p className="text-muted">Perfect for travelers.</p>
                <ul className="list-unstyled mb-4">
                  <li className="mb-2"><FaCheck className="text-success me-2" /> Single Day Access</li>
                  <li className="mb-2"><FaCheck className="text-success me-2" /> Locker Room Access</li>
                  <li className="mb-2 text-muted"><FaTimes className="text-danger me-2" /> Guest Pass</li>
                </ul>
                <Link to="/login" className="btn btn-outline-dark w-100 mt-auto">Get Day Pass</Link>
              </div>
            </div>

            {/* Monthly Plan */}
            <div className="col-lg-4 col-md-6">
              <div className="pricing-card h-100">
                <h3>Monthly</h3>
                <div className="price">$45<span>/mo</span></div>
                <p className="text-muted">Flexible commitment.</p>
                <ul className="list-unstyled mb-4">
                  <li className="mb-2"><FaCheck className="text-success me-2" /> 24/7 Gym Access</li>
                  <li className="mb-2"><FaCheck className="text-success me-2" /> Free Group Classes</li>
                  <li className="mb-2"><FaCheck className="text-success me-2" /> 1 Guest Pass/mo</li>
                </ul>
                <Link to="/login" className="btn btn-outline-dark w-100 mt-auto">Join Monthly</Link>
              </div>
            </div>

            {/* Yearly Plan */}
            <div className="col-lg-4 col-md-6">
              <div className="pricing-card h-100 position-relative overflow-hidden" style={{borderColor: 'var(--primary-color)'}}>
                <div className="badge-ribbon">Best Value</div>
                <h3>Yearly</h3>
                <div className="price">$450<span>/yr</span></div>
                <p className="text-muted">Save 2 months fees.</p>
                <ul className="list-unstyled mb-4">
                  <li className="mb-2"><FaCheck className="text-success me-2" /> <strong>All Monthly Perks</strong></li>
                  <li className="mb-2"><FaCheck className="text-success me-2" /> Private Intro Session</li>
                  <li className="mb-2"><FaCheck className="text-success me-2" /> Unlimited Guest Passes</li>
                </ul>
                <Link to="/login" className="btn btn-info w-100 mt-auto fw-bold">Go Yearly</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section (Added) */}
      <section id="contact" className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Get In Touch</h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <form className="bg-white p-4 p-md-5 rounded-4 shadow-sm">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input type="text" className="form-control" id="name" placeholder="John Doe" />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input type="email" className="form-control" id="email" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea className="form-control" id="message" rows="5" placeholder="How can we help you?"></textarea>
                </div>
                <button type="button" className="btn btn-info px-5 fw-bold">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Landing;