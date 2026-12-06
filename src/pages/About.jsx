import { useRef, useState } from 'react';
import { useIntersectionObserver } from '../utils/animations';

const About = () => {
  const sectionRef = useRef();
  const [activeService, setActiveService] = useState(null);

  useIntersectionObserver(sectionRef, (entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });





  return (
    <main>
      <section ref={sectionRef} className="section about-section" id="about">
        <div className="about-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-description">
            Passionate full-stack engineer with expertise in building scalable web applications and creating exceptional user experiences.
          </p>
        </div>

        <div className="about-content">
          <div className="about-intro">
            <div className="about-text">
              <h3>Who I Am</h3>
              <p>
                A passionate full-stack engineer with experience in building scalable web applications and seamless user experiences. Skilled in JavaScript, React, Node.js, Python, and more, I enjoy crafting efficient and elegant solutions to complex problems. Transforming pixelated, bite-sized components into seamless digital UI/UX.
              </p>
              <p>
                A graduate with a Diploma in Computer Science from Tshwane University of Technology (TUT), I have gained hands-on experience through internships, hackathons, and personal projects. I believe in writing clean, maintainable code and staying up-to-date with the latest technologies and best practices.
              </p>
              <div className="about-stats">
                <div className="stat">
                  <span className="stat-number">20</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat">
                  <span className="stat-number">1+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat">
                  <span className="stat-number">1</span>
                  <span className="stat-label">Hackathon Wins</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="profile-placeholder">
                <i className="fa fa-user-circle"></i>
              </div>
            </div>
          </div>

          <div className="experience-section">
            <h3>Experience</h3>
            <div className="experience-timeline">
              <div className="experience-item">
                <div className="experience-header">
                  <h4>Intern</h4>
                  <span className="company">ICEP</span>
                  <span className="period">Feb 2026 - Jul 2026</span>
                </div>
                <p className="experience-description">Internship in Emalahleni building full-stack solutions that improve community access and institutional efficiency.</p>
                <ul className="achievements">
                  <li>Developed full-stack solutions using React, Node.js, Express and PostgreSQL</li>
                  <li>Built responsive UIs and REST APIs</li>
                  <li>Collaborated with stakeholders within Agile workflows</li>
                  <li>Delivered scalable, database-driven IT solutions</li>
                </ul>
              </div>
              <div className="experience-item">
                <div className="experience-header">
                  <h4>Full-Stack Developer Trainee</h4>
                  <span className="company">CodeTribe Academy / mLab</span>
                  <span className="period">Jun 2025 - Jan 2026</span>
                </div>
                <p className="experience-description">Intensive full-stack development training in Polokwane, building web and mobile applications with modern technologies and software development best practices.</p>
                <ul className="achievements">
                  <li>Developed full-stack applications using React, Node.js, Express and PostgreSQL</li>
                  <li>Built responsive UIs and REST APIs within Agile delivery teams</li>
                  <li>Used Git and GitHub for version control and peer code reviews</li>
                </ul>
              </div>
              <div className="experience-item">
                <div className="experience-header">
                  <h4>2nd Place</h4>
                  <span className="company">Limpopo Varsity Hackathon (LVH)</span>
                  <span className="period">Oct 2025</span>
                </div>
                <p className="experience-description">Won second place at the Limpopo Varsity Hackathon in Polokwane with a pesticide-control app.</p>
                <ul className="achievements">
                  <li>Built a pesticide-control app using TensorFlow, React + Redux and Firebase</li>
                  <li>Worked in a team under tight time constraints</li>
                  <li>Presented the solution to judges</li>
                </ul>
              </div>
              <div className="experience-item">
                <div className="experience-header">
                  <h4>Hacker</h4>
                  <span className="company">Telkom 10x Hackathon</span>
                  <span className="period">Sep 2025</span>
                </div>
                <p className="experience-description">Competed in the Telkom 10x Hackathon in Polokwane.</p>
                <ul className="achievements">
                  <li>Built MediClinic, a database system to prevent duplicate prescriptions and improve patient safety</li>
                </ul>
              </div>
              <div className="experience-item">
                <div className="experience-header">
                  <h4>Technical Support Specialist</h4>
                  <span className="company">NEC XON</span>
                  <span className="period">Dec 2022 (1 mo.)</span>
                </div>
                <p className="experience-description">Installed and maintained retail technology solutions in Midrand, including rails, ESL tags and supporting infrastructure.</p>
                <ul className="achievements">
                  <li>Installed and maintained rails, ESL tags and supporting infrastructure</li>
                  <li>Supported POS systems, led deployments and resolved technical issues</li>
                </ul>
              </div>
              <div className="experience-item">
                <div className="experience-header">
                  <h4>Participant</h4>
                  <span className="company">Tshwane Varsity Hackathon (TVH)</span>
                  <span className="period">Nov 2022</span>
                </div>
                <p className="experience-description">First hackathon, as a first-year Computer Science student at Tshwane University of Technology.</p>
                <ul className="achievements">
                  <li>Developed an early disease-detection system using patient medical records and consultation data from app users</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="services-section">
            <h3>What I Do</h3>
            <p className="services-intro">
              I offer a comprehensive range of web development and design services to help bring your ideas to life. Each service is tailored to meet your specific needs and goals.
            </p>

            <div className="services-grid">
              <div
                className={`service-card ${activeService === 1 ? 'active' : ''}`}
                onClick={() => setActiveService(activeService === 1 ? null : 1)}
              >
                <div className="service-header">
                  <div className="service-icon">
                    <i className="fa fa-code"></i>
                  </div>
                  <h4 className="service-title">Full-Stack Web Development</h4>
                  <div className="service-toggle">
                    <i className={`fa fa-chevron-${activeService === 1 ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <p className="service-description">Building robust, scalable web applications using modern technologies like React, Node.js, and cloud platforms.</p>
                {activeService === 1 && (
                  <div className="service-details">
                    <div className="service-features">
                      <h5>What's Included:</h5>
                      <ul>
                        <li>Custom web application development</li>
                        <li>API design and implementation</li>
                        <li>Database architecture and optimization</li>
                        <li>Performance optimization and SEO</li>
                        <li>Responsive design for all devices</li>
                      </ul>
                    </div>
                    <div className="service-tech">
                      <h5>Technologies:</h5>
                      <div className="tech-tags">
                        <span className="tech-tag">React</span>
                        <span className="tech-tag">Node.js</span>
                        <span className="tech-tag">Express</span>
                        <span className="tech-tag">MongoDB</span>
                        <span className="tech-tag">PostgreSQL</span>
                        <span className="tech-tag">AWS</span>
                      </div>
                    </div>
                    <div className="service-cta">
                      <button className="btn btn-primary">Get Started</button>
                      <button className="btn btn-outline">Learn More</button>
                    </div>
                  </div>
                )}
              </div>
              <div
                className={`service-card ${activeService === 2 ? 'active' : ''}`}
                onClick={() => setActiveService(activeService === 2 ? null : 2)}
              >
                <div className="service-header">
                  <div className="service-icon">
                    <i className="fa fa-palette"></i>
                  </div>
                  <h4 className="service-title">UI/UX Design</h4>
                  <div className="service-toggle">
                    <i className={`fa fa-chevron-${activeService === 2 ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <p className="service-description">Creating intuitive, beautiful user interfaces that provide exceptional user experiences and drive engagement.</p>
                {activeService === 2 && (
                  <div className="service-details">
                    <div className="service-features">
                      <h5>What's Included:</h5>
                      <ul>
                        <li>User research and analysis</li>
                        <li>Wireframing and prototyping</li>
                        <li>Visual design and branding</li>
                        <li>Usability testing and iteration</li>
                        <li>Design system creation</li>
                      </ul>
                    </div>
                    <div className="service-tech">
                      <h5>Technologies:</h5>
                      <div className="tech-tags">
                        <span className="tech-tag">Figma</span>
                        <span className="tech-tag">Adobe XD</span>
                        <span className="tech-tag">Sketch</span>
                        <span className="tech-tag">InVision</span>
                        <span className="tech-tag">Principle</span>
                      </div>
                    </div>
                    <div className="service-cta">
                      <button className="btn btn-primary">Get Started</button>
                      <button className="btn btn-outline">Learn More</button>
                    </div>
                  </div>
                )}
              </div>
              <div
                className={`service-card ${activeService === 3 ? 'active' : ''}`}
                onClick={() => setActiveService(activeService === 3 ? null : 3)}
              >
                <div className="service-header">
                  <div className="service-icon">
                    <i className="fa fa-lightbulb"></i>
                  </div>
                  <h4 className="service-title">Technical Consulting</h4>
                  <div className="service-toggle">
                    <i className={`fa fa-chevron-${activeService === 3 ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <p className="service-description">Providing expert guidance on technology choices, architecture decisions, and development best practices.</p>
                {activeService === 3 && (
                  <div className="service-details">
                    <div className="service-features">
                      <h5>What's Included:</h5>
                      <ul>
                        <li>Technology stack recommendations</li>
                        <li>Code review and optimization</li>
                        <li>Architecture planning and design</li>
                        <li>Performance auditing</li>
                        <li>Team training and mentoring</li>
                      </ul>
                    </div>
                    <div className="service-tech">
                      <h5>Technologies:</h5>
                      <div className="tech-tags">
                        <span className="tech-tag">JavaScript</span>
                        <span className="tech-tag">Python</span>
                        <span className="tech-tag">DevOps</span>
                        <span className="tech-tag">Cloud Architecture</span>
                        <span className="tech-tag">Agile</span>
                      </div>
                    </div>
                    <div className="service-cta">
                      <button className="btn btn-primary">Get Started</button>
                      <button className="btn btn-outline">Learn More</button>
                    </div>
                  </div>
                )}
              </div>
              <div
                className={`service-card ${activeService === 4 ? 'active' : ''}`}
                onClick={() => setActiveService(activeService === 4 ? null : 4)}
              >
                <div className="service-header">
                  <div className="service-icon">
                    <i className="fa fa-tasks"></i>
                  </div>
                  <h4 className="service-title">Project Management</h4>
                  <div className="service-toggle">
                    <i className={`fa fa-chevron-${activeService === 4 ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <p className="service-description">Leading development projects from concept to deployment with efficient planning and execution.</p>
                {activeService === 4 && (
                  <div className="service-details">
                    <div className="service-features">
                      <h5>What's Included:</h5>
                      <ul>
                        <li>Project planning and scoping</li>
                        <li>Timeline and milestone management</li>
                        <li>Risk assessment and mitigation</li>
                        <li>Stakeholder communication</li>
                        <li>Quality assurance and testing</li>
                      </ul>
                    </div>
                    <div className="service-tech">
                      <h5>Technologies:</h5>
                      <div className="tech-tags">
                        <span className="tech-tag">Jira</span>
                        <span className="tech-tag">Trello</span>
                        <span className="tech-tag">Asana</span>
                        <span className="tech-tag">Slack</span>
                        <span className="tech-tag">Git</span>
                        <span className="tech-tag">CI/CD</span>
                      </div>
                    </div>
                    <div className="service-cta">
                      <button className="btn btn-primary">Get Started</button>
                      <button className="btn btn-outline">Learn More</button>
                    </div>
                  </div>
                )}
              </div>
              <div
                className={`service-card ${activeService === 5 ? 'active' : ''}`}
                onClick={() => setActiveService(activeService === 5 ? null : 5)}
              >
                <div className="service-header">
                  <div className="service-icon">
                    <i className="fa fa-mobile-alt"></i>
                  </div>
                  <h4 className="service-title">Mobile App Development</h4>
                  <div className="service-toggle">
                    <i className={`fa fa-chevron-${activeService === 5 ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <p className="service-description">Developing native and cross-platform mobile applications for iOS and Android devices.</p>
                {activeService === 5 && (
                  <div className="service-details">
                    <div className="service-features">
                      <h5>What's Included:</h5>
                      <ul>
                        <li>Native Android development</li>
                        <li>Cross-platform solutions</li>
                        <li>App store optimization</li>
                        <li>Push notifications and analytics</li>
                        <li>Offline functionality</li>
                      </ul>
                    </div>
                    <div className="service-tech">
                      <h5>Technologies:</h5>
                      <div className="tech-tags">
                        <span className="tech-tag">React Native</span>
                        <span className="tech-tag">Flutter</span>
                        <span className="tech-tag">Swift</span>
                        <span className="tech-tag">Kotlin</span>
                        <span className="tech-tag">Firebase</span>
                      </div>
                    </div>
                    <div className="service-cta">
                      <button className="btn btn-primary">Get Started</button>
                      <button className="btn btn-outline">Learn More</button>
                    </div>
                  </div>
                )}
              </div>
              <div
                className={`service-card ${activeService === 6 ? 'active' : ''}`}
                onClick={() => setActiveService(activeService === 6 ? null : 6)}
              >
                <div className="service-header">
                  <div className="service-icon">
                    <i className="fa fa-shopping-cart"></i>
                  </div>
                  <h4 className="service-title">E-commerce Solutions</h4>
                  <div className="service-toggle">
                    <i className={`fa fa-chevron-${activeService === 6 ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <p className="service-description">Building secure, scalable e-commerce platforms with payment integration and inventory management.</p>
                {activeService === 6 && (
                  <div className="service-details">
                    <div className="service-features">
                      <h5>What's Included:</h5>
                      <ul>
                        <li>Custom e-commerce platforms</li>
                        <li>Payment gateway integration</li>
                        <li>Inventory and order management</li>
                        <li>Customer portal development</li>
                        <li>Analytics and reporting</li>
                      </ul>
                    </div>
                    <div className="service-tech">
                      <h5>Technologies:</h5>
                      <div className="tech-tags">
                        <span className="tech-tag">Shopify</span>
                        <span className="tech-tag">WooCommerce</span>
                        <span className="tech-tag">Stripe</span>
                        <span className="tech-tag">PayPal</span>
                        <span className="tech-tag">BigCommerce</span>
                      </div>
                    </div>
                    <div className="service-cta">
                      <button className="btn btn-primary">Get Started</button>
                      <button className="btn btn-outline">Learn More</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <a href="/assets/resume.pdf" download className="btn btn-primary btn-large">Download Resume</a>
          <button className="btn btn-outline btn-large">Get In Touch</button>
        </div>
      </section>
    </main>
  );
};

export default About;
