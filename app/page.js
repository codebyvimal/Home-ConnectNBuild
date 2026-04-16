import Image from "next/image";
import "./page.css";

// 1. Header / Navbar
const Header = () => (
  <header className="header">
    <div className="container header-container">
      <div className="logo">
        <div className="logo-icon"></div>
        <span>NexusBuild</span>
      </div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <button className="btn btn-primary">Get a Quote</button>
    </div>
  </header>
);

// 2. Hero Section
const Hero = () => (
  <section id="home" className="hero">
    <Image src="/hero-bg.png" alt="Construction Hero" fill priority className="hero-bg" />
    <div className="hero-overlay"></div>
    <div className="container hero-content">
      <h1 className="hero-heading">Welcome To Our Construction</h1>
      <p className="hero-subtext">We build the future with excellence, precision, and state-of-the-art engineering. Experience the standard of quality.</p>
      <div className="hero-buttons">
        <button className="btn btn-primary">Our Services</button>
        <button className="btn btn-secondary">Contact Us</button>
      </div>
    </div>
  </section>
);

// 3. Quick Info Bar
const QuickInfo = () => (
  <div className="quick-info">
    <div className="container info-container">
      <div className="info-item">
        <strong>Address</strong>
        <span>123 Nexus Blvd, CA</span>
      </div>
      <div className="info-item">
        <strong>Phone</strong>
        <span>+1 (800) 123-4567</span>
      </div>
      <div className="info-item">
        <strong>Opening Time</strong>
        <span>Mon - Fri: 8am - 6pm</span>
      </div>
      <div className="info-item">
        <strong>Office Location</strong>
        <span>Los Angeles, USA</span>
      </div>
    </div>
  </div>
);

// 4. Stats Section
const Stats = () => (
  <section className="stats container">
    <div className="stats-grid">
      {[{ title: 'Projects Done', value: '450+' }, { title: 'Happy Clients', value: '380+' }, { title: 'Machines', value: '120+' }, { title: 'Employees', value: '550+' }].map((stat, i) => (
        <div key={i} className="stat-card">
          <h3>{stat.value}</h3>
          <p>{stat.title}</p>
        </div>
      ))}
    </div>
  </section>
);

// 5. Featured Projects
const FeaturedProjects = () => (
  <section id="projects" className="projects">
    <div className="container">
      <span className="section-subtitle">Our Work</span>
      <h2 className="section-title">Featured Projects</h2>
      <div className="filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Commercial</button>
        <button className="filter-btn">Residential</button>
      </div>
      <div className="project-grid">
        <div className="project-card">
          <Image src="/project-commercial.png" alt="Commercial" width={400} height={300} className="proj-img" />
          <div className="proj-info"><h3>Nexus Tower</h3><p>Commercial</p></div>
        </div>
        <div className="project-card">
          <Image src="/project-residential.png" alt="Residential" width={400} height={300} className="proj-img" />
          <div className="proj-info"><h3>Valley Views</h3><p>Residential</p></div>
        </div>
        <div className="project-card">
          <Image src="/project-commercial.png" alt="Commercial 2" width={400} height={300} className="proj-img" />
          <div className="proj-info"><h3>Skyline Hub</h3><p>Commercial</p></div>
        </div>
      </div>
    </div>
  </section>
);

// 6. Services Section
const Services = () => {
  const services = [
    "General Construction", "Architectural Design", "Interior Renovation",
    "Project Management", "Structure Development", "Maintenance Services"
  ];
  return (
    <section id="services" className="services container">
      <span className="section-subtitle">What We Do</span>
      <h2 className="section-title">Services Section</h2>
      <div className="services-grid">
        {services.map((srv, i) => (
          <div key={i} className="service-card">
            <div className="icon-placeholder"></div>
            <h3>{srv}</h3>
            <p>Exceptional quality and precision in {srv.toLowerCase()} for commercial and residential needs.</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// 7. How It Works
const HowItWorks = () => (
  <section className="how-it-works">
    <div className="container">
      <span className="section-subtitle">Process</span>
      <h2 className="section-title">How It Works</h2>
      <div className="steps-container">
        {["Consultation", "Planning", "Design", "Construction", "Handover"].map((step, i) => (
           <div key={i} className="step">
             <div className="step-number">{i + 1}</div>
             <h4>{step}</h4>
           </div>
        ))}
      </div>
    </div>
  </section>
);

// 8. Why Choose Us
const WhyChooseUs = () => {
  const causes = ["Quality Assurance", "On-time Delivery", "Expert Team", "Customer Satisfaction"];
  return (
    <section className="why-us container">
      <span className="section-subtitle">Benefits</span>
      <h2 className="section-title">Why Choose Us</h2>
      <div className="why-grid">
        {causes.map((c, i) => (
          <div key={i} className="why-card">
            <h4>{c}</h4>
            <p>We guarantee top-tier performance for every milestone in our {c.toLowerCase()} protocol.</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// 9. Team Section
const Team = () => (
  <section id="about" className="team">
    <div className="container">
      <span className="section-subtitle">The Experts</span>
      <h2 className="section-title">Team Section</h2>
      <div className="team-grid">
        {[{name: "John Doe", role: "Chief Architect"}, {name: "Jane Smith", role: "Project Manager"}, {name: "Mike Tyson", role: "Head Engineer"}].map((m, i) => (
          <div key={i} className="team-card">
            <div className="team-img-placeholder"></div>
            <div className="team-info">
              <h4>{m.name}</h4>
              <span>{m.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// 10. Testimonials
const Testimonials = () => (
  <section className="testimonials">
    <div className="testi-overlay"></div>
    <div className="container testi-content">
      <h2 className="section-title">Testimonials</h2>
      <div className="testi-card">
        <p>"NexusBuild managed everything exceptionally well. Outstanding attention to detail and on-time execution. Highly recommend!"</p>
        <strong>- Sarah Connor, CEO</strong>
      </div>
    </div>
  </section>
);

// 11. Blog Section
const Blog = () => (
  <section className="blog container">
    <span className="section-subtitle">Latest News</span>
      <h2 className="section-title">Blog Section</h2>
      <div className="blog-grid">
        {[1,2,3].map(i => (
          <div key={i} className="blog-card">
            <div className="blog-img-placeholder"></div>
            <div className="blog-meta">Oct 1{i}, 2026</div>
            <h4>Modern Architectural Trends {i}</h4>
            <p>Discover how the construction landscape is changing...</p>
          </div>
        ))}
      </div>
  </section>
);

// 12. CTA Section
const CTASection = () => (
  <section className="cta-section">
    <div className="container cta-container">
      <h2>Ready to Hire The Best Construction Team?</h2>
      <p>Let's build something extraordinary together.</p>
      <div className="cta-btns">
        <button className="btn btn-primary">Get a Quote</button>
        <button className="btn btn-secondary">Contact Us</button>
      </div>
    </div>
  </section>
);

// 13. Footer
const Footer = () => (
  <footer id="contact" className="footer">
    <div className="container footer-grid">
      <div>
        <div className="logo"><div className="logo-icon"></div><span>NexusBuild</span></div>
        <p className="mt-4">Delivering high-quality structural execution for the modern world.</p>
      </div>
      <div>
        <h3>Quick Links</h3>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </div>
      <div>
        <h3>Contact</h3>
        <ul>
          <li>123 Nexus Blvd, CA</li>
          <li>info@nexusbuild.com</li>
          <li>+1 800 123 4567</li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2026 NexusBuild Construction. All rights reserved.</p>
    </div>
  </footer>
);

export default function Home() {
  return (
    <main className="main">
      <Header />
      <Hero />
      <QuickInfo />
      <Stats />
      <FeaturedProjects />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <Team />
      <Testimonials />
      <Blog />
      <CTASection />
      <Footer />
    </main>
  );
}
