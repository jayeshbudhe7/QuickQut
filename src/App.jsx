import { useState } from "react";
import "./App.css";
import Admin from "./Admin";

function App() {
  const handleEnquirySubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const enquiry = {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      service: data.get("service"),
      message: data.get("message"),
    };

    try {
      const response = await fetch("https://quickqut.onrender.com/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiry),
      });

      if (!response.ok) {
        alert("Failed to save the enquiry. Please check the backend and MySQL.");
        return;
      }

      const text = `Hello QuickQut! I want to enquire about a project.

Name: ${enquiry.name}
Phone: ${enquiry.phone}
Email: ${enquiry.email || "Not provided"}
Service: ${enquiry.service}
Project Details: ${enquiry.message || "Not provided"}`;

      const whatsappUrl = `https://wa.me/917977880738?text=${encodeURIComponent(
        text
      )}`;

      window.open(whatsappUrl, "_blank");
      form.reset();
    } catch (error) {
      console.error(error);
      alert(
        "Could not connect to the backend. Please check whether the backend server is running."
      );
    }
  };
  

  if (window.location.pathname === "/admin") {
    return <Admin />;
  }

  return (
    <div className="website">
      <nav className="navbar">
        <a href="#home" className="logo">
          QUICK<span>QUT</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#work">Our Work</a>
          <a href="#about">About</a>
        </div>

<div className="nav-actions">
  <a href="/admin" className="nav-btn">
    Admin Login ↗
  </a>

  <a href="#contact" className="nav-btn">
    Let's Talk ↗
  </a>
</div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">CREATIVE PRODUCTION HOUSE</p>

          <h1>
            WE CREATE
            <br />
            <span>VISUAL STORIES.</span>
          </h1>

          <p className="hero-description">
            From corporate films to cinematic experiences, we turn your vision
            into powerful visual stories.
          </p>

          <div className="hero-buttons">
            <a href="#work" className="primary-btn">
              Explore Our Work ↗
            </a>

            <a href="#services" className="secondary-btn">
              Our Services
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle"></div>

          <div className="camera-frame">
            <span className="rec">● REC</span>
            <span className="camera-text">4K / 24 FPS</span>
            <div className="camera-icon">🎥</div>
            <p>
              BEHIND EVERY FRAME
              <br />
              IS A STORY.
            </p>
          </div>

          <span className="visual-label">CINEMATIC PRODUCTION</span>
        </div>

        <div className="hero-bottom">
          <span>VIDEO PRODUCTION</span>
          <span>ADVERTISING</span>
          <span>CINEMATOGRAPHY</span>
          <span>CREATIVE STORYTELLING</span>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>
            OUR <span>SERVICES</span>
          </h2>
          <p>Creative production for brands, businesses and people.</p>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <span className="service-number">01</span>
            <h3>Corporate & Commercial Ads</h3>
            <p>Brand films, promotional videos and business campaigns.</p>
            <span className="service-arrow">↗</span>
          </div>

          <div className="service-card">
            <span className="service-number">02</span>
            <h3>Political Campaigns</h3>
            <p>Campaign films, public events and political advertising.</p>
            <span className="service-arrow">↗</span>
          </div>

          <div className="service-card">
            <span className="service-number">03</span>
            <h3>Automotive Films</h3>
            <p>Car delivery shoots and cinematic automotive visuals.</p>
            <span className="service-arrow">↗</span>
          </div>

          <div className="service-card">
            <span className="service-number">04</span>
            <h3>Wedding Cinematography</h3>
            <p>Beautifully captured moments and cinematic wedding films.</p>
            <span className="service-arrow">↗</span>
          </div>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-heading">
          <p className="eyebrow">OUR PORTFOLIO</p>
          <h2>
            SELECTED <span>WORK</span>
          </h2>
          <p>Stories captured through our lens.</p>
        </div>

        <div className="work-grid">
          <div className="work-card">
            <div className="work-image">
              <video controls muted playsInline preload="metadata">
                <source src="/videos/IMG_0368.mp4" type="video/mp4" />
                Your browser does not support video.
              </video>
              <span>01 /EVENT'S</span>
            </div>
            <h3> EVENT PRODUCTION</h3>
          </div>

          <div className="work-card">
            <div className="work-image">
              <video controls muted playsInline preload="metadata">
                <source src="/videos/IMG_2553.mp4" type="video/mp4" />
                Your browser does not support video.
              </video>
              <span>02 / CREATIVE PRODUCTION</span>
            </div>
            <h3>CREATIVE PRODUCTION</h3>
          </div>

          <div className="work-card">
            <div className="work-image">
              <video controls muted playsInline preload="metadata">
                <source src="/videos/IMG_7284.mp4" type="video/mp4" />
                Your browser does not support video.
              </video>
              <span>03 /ADVERTISEMENT</span>
            </div>
            <h3>AUTOMOTIVE PRODUCTION</h3>
          </div>

          <div className="work-card">
            <div className="work-image">
              <video controls muted playsInline preload="metadata">
<source src="/videos/IMG_7991.mp4" type="video/mp4" />
                Your browser does not support video.
              </video>
              <span>04 /ADVERTISEMENT</span>
            </div>
            <h3>CONTRUCTION PRODUCTION</h3>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-content">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            LET'S CREATE
            <br />
            <span>SOMETHING GREAT.</span>
          </h2>

          <p className="contact-description">
            Tell us about your project. Let’s make something memorable.
          </p>

          <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
            <div className="form-row">
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                required
              />
            </div>

            <input
              name="email"
              type="email"
              placeholder="Email Address"
            />

            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Select a Service
              </option>
              <option value="Corporate & Commercial Ads">
                Corporate & Commercial Ads
              </option>
              <option value="Political Campaigns">Political Campaigns</option>
              <option value="Automotive Films">Automotive Films</option>
              <option value="Wedding Cinematography">
                Wedding Cinematography
              </option>
              <option value="Other">Other</option>
            </select>

            <textarea
              name="message"
              placeholder="Tell us about your project..."
              rows="4"
            />

            <button type="submit" className="primary-btn">
              Send Enquiry ↗
            </button>
          </form>
        </div>
      </section>

      <footer id="about">
        <a href="#home" className="logo">
          QUICK<span>QUT</span>
        </a>
        <p>Creative Production House</p>
        <p>© 2026 QuickQut. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;