import { useRef, useEffect, useState } from 'react';
import { useIntersectionObserver } from '../utils/animations';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaProjectDiagram, FaTrophy, FaMedal, FaArrowRight } from 'react-icons/fa';
import PropTypes from 'prop-types';

const AnimatedCounter = ({ end, duration = 2000, visible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;

    let startTime = null;
    const animate = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [visible, end, duration]);

  return <span>{count}</span>;
};

AnimatedCounter.propTypes = {
  end: PropTypes.number.isRequired,
  duration: PropTypes.number,
  visible: PropTypes.bool.isRequired,
};

const Experience = () => {
  const sectionRef = useRef();
  const [countersVisible, setCountersVisible] = useState(false);
  const [expandedItems, setExpandedItems] = useState(new Set());

  useIntersectionObserver(sectionRef, (entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      setCountersVisible(true);
    }
  });

  const toggleExpanded = (index) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedItems(newExpanded);
  };



  const experiences = [
    {
      company: 'ICEP',
      role: 'Intern',
      year: 'Feb 2026 - Jul 2026',
      type: 'experience',
      description: 'Internship in Emalahleni building full-stack solutions that improve community access and institutional efficiency.',
      responsibilities: [
        'Developed full-stack solutions using React, Node.js, Express and PostgreSQL',
        'Built responsive UIs and REST APIs',
        'Collaborated with stakeholders within Agile workflows',
        'Delivered scalable, database-driven IT solutions'
      ],
      skills: [
        'React, Node.js, Express',
        'PostgreSQL',
        'REST APIs',
        'Agile/Scrum'
      ],
      achievements: [
        'Delivered database-driven solutions for community and institutional use'
      ],
      references: [
        {
          name: 'Gustav Mamosadi (ICEP Facilitator)',
          contact: '072 282 6821'
        }
      ]
    },
    {
      company: 'CodeTribe Academy / mLab',
      role: 'Full-Stack Developer Trainee',
      year: 'Jun 2025 - Jan 2026',
      type: 'experience',
      description: 'Intensive full-stack development training in Polokwane, building web and mobile applications with modern technologies and software development best practices.',
      responsibilities: [
        'Developed full-stack applications using React, Node.js, Express and PostgreSQL',
        'Built responsive UIs and REST APIs within Agile delivery teams',
        'Used Git and GitHub for version control and peer code reviews'
      ],
      skills: [
        'React, Node.js, Express',
        'PostgreSQL',
        'REST APIs',
        'Git, GitHub, Agile'
      ],
      achievements: [
        'Built multiple full-stack applications',
        'Improved UX within Agile delivery teams'
      ],
      references: [
        {
          name: 'Mahlatse Serathi (Trainee Software Developer, mLab/CodeTribe)',
          contact: '067 648 2868'
        }
      ]
    },
    {
      company: 'Limpopo Varsity Hackathon (LVH)',
      role: '2nd Place',
      year: 'Oct 2025',
      type: 'achievement',
      description: 'Won second place at the Limpopo Varsity Hackathon in Polokwane with a pesticide-control app.',
      responsibilities: [
        'Built a pesticide-control app using TensorFlow, React + Redux and Firebase',
        'Worked in a team under tight time constraints',
        'Presented the solution to judges'
      ],
      skills: [
        'TensorFlow (AI/ML)',
        'React + Redux',
        'Firebase',
        'Rapid prototyping'
      ],
      achievements: [
        'Second place overall'
      ]
    },
    {
      company: 'Telkom 10x Hackathon',
      role: 'Hacker',
      year: 'Sep 2025',
      type: 'experience',
      description: 'Competed in the Telkom 10x Hackathon in Polokwane.',
      responsibilities: [
        'Built MediClinic, a database system to prevent duplicate prescriptions and improve patient safety'
      ],
      skills: [
        'Database design',
        'Problem-solving',
        'Rapid prototyping'
      ],
      achievements: [
        'Delivered a working MediClinic prototype'
      ]
    },
    {
      company: 'NEC XON',
      role: 'Technical Support Specialist',
      year: 'Dec 2022 (1 mo.)',
      type: 'experience',
      description: 'Installed and maintained retail technology solutions in Midrand, including rails, ESL tags and supporting infrastructure.',
      responsibilities: [
        'Installed and maintained rails, ESL tags and supporting infrastructure',
        'Supported POS systems, led deployments and resolved technical issues'
      ],
      skills: [
        'ESL tag installation',
        'POS systems',
        'Technical troubleshooting'
      ],
      achievements: [
        'Led deployments and resolved technical issues'
      ],
      references: [
        {
          name: 'Joel Phatlane',
          contact: '078 389 3087'
        },
        {
          name: 'Nico Botha',
          contact: '072 255 3393'
        }
      ]
    },
    {
      company: 'Tshwane Varsity Hackathon (TVH)',
      role: 'Participant',
      year: 'Nov 2022',
      type: 'experience',
      description: 'First hackathon, as a first-year Computer Science student at Tshwane University of Technology.',
      responsibilities: [
        'Developed an early disease-detection system using patient medical records and consultation data from app users'
      ],
      skills: [
        'Data-driven problem solving',
        'Team collaboration'
      ],
      achievements: [
        'Gained first hackathon experience'
      ]
    }
  ];

  const skillCategories = [
    { category: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'React Native'] },
    { category: 'Backend', skills: ['Node.js', 'Express', 'Python', 'Java', 'C/C++'] },
    { category: 'Databases', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'PL/SQL'] },
    { category: 'Architecture & Tools', skills: ['MVC/MVVM', 'REST APIs', 'Git', 'GitHub', 'Postman', 'Linux', 'Agile/Scrum'] },
    { category: 'Specialized', skills: ['TensorFlow (AI/ML)', 'Firebase', 'Redux', 'Cybersecurity', 'POS Systems', 'Figma (UI/UX)', 'Clean Code'] }
  ];

  const featuredProjects = [
    {
      title: 'AgentMrNMT - AI Forex Trading Dashboard',
      description: 'Live AI signal dashboard (web and Android) that refreshes trading signals every 30 minutes during market hours.',
      tech: ['Web App', 'Android', 'Vercel'],
      link: '/projects'
    },
    {
      title: 'Collaborative Code Review Platform',
      description: 'A platform for teams to collaborate on reviewing code.',
      tech: ['TypeScript'],
      link: '/projects'
    },
    {
      title: 'Shopping List App & API',
      description: 'A mobile shopping list app backed by its own REST API.',
      tech: ['React Native', 'TypeScript', 'Node.js'],
      link: '/projects'
    }
  ];

  return (
    <main>
      <section ref={sectionRef} className="experience-section" id="experience">
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Professional Journey</h2>
          <p className="section-description">
            A timeline of my professional growth, achievements, and continuous learning in the world of technology.
          </p>
        </motion.div>

        {/* Enhanced Stats Section */}
        <div className="stats-overview">
          <div className="stats-grid">
            <motion.div
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={countersVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="stat-icon">
                <FaProjectDiagram style={{ fontSize: '2.5rem', color: 'var(--accent)' }} />
              </div>
              <div className="stat-content">
                <div className="stat-number">
                  <AnimatedCounter end={20} visible={countersVisible} />
                  <span>+</span>
                </div>
                <div className="stat-label">Projects Completed</div>
              </div>
            </motion.div>

            <motion.div
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={countersVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="stat-icon">
                <FaTrophy style={{ fontSize: '2.5rem', color: 'var(--accent)' }} />
              </div>
              <div className="stat-content">
                <div className="stat-number">
                  <AnimatedCounter end={3} visible={countersVisible} />
                </div>
                <div className="stat-label">Hackathons Participated</div>
              </div>
            </motion.div>

            <motion.div
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={countersVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="stat-icon">
                <FaMedal style={{ fontSize: '2.5rem', color: 'var(--accent)' }} />
              </div>
              <div className="stat-content">
                <div className="stat-number">
                  <AnimatedCounter end={1} visible={countersVisible} />
                </div>
                <div className="stat-label">Hackathon Win</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="experience-timeline">
          <div className="timeline-line"></div>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} ${exp.type}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="timeline-content">
                <div className="timeline-header">
                  <div className="timeline-dot"></div>
                  <div className="timeline-meta">
                    <h3 className="timeline-company">{exp.company}</h3>
                    <span className="timeline-role">{exp.role}</span>
                    <span className="timeline-year">{exp.year}</span>
                  </div>
                </div>

                <div className="timeline-body">
                  <p className="timeline-description">{exp.description}</p>

                  <div className="timeline-details">
                    <div className="detail-section">
                      <h4>Key Responsibilities</h4>
                      <ul>
                        {exp.responsibilities.slice(0, expandedItems.has(index) ? exp.responsibilities.length : 2).map((resp, i) => (
                          <li key={i}>{resp}</li>
                        ))}
                      </ul>
                      {exp.responsibilities.length > 2 && (
                        <button
                          className="expand-btn"
                          onClick={() => toggleExpanded(index)}
                        >
                          {expandedItems.has(index) ? 'Show Less' : `Show ${exp.responsibilities.length - 2} More`}
                        </button>
                      )}
                    </div>

                    <div className="detail-section">
                      <h4>Skills Applied</h4>
                      <div className="skill-tags">
                        {exp.skills.map((skill, i) => (
                          <span key={i} className="btn btn-sm btn-primary" style={{ marginRight: '0.5rem', marginBottom: '0.25rem' }}>{skill}</span>
                        ))}
                      </div>
                    </div>

                    {exp.achievements && (
                      <div className="detail-section">
                        <h4>Achievements</h4>
                        <ul>
                          {exp.achievements.map((achievement, i) => (
                            <li key={i}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.references && (
                      <div className="detail-section">
                        <h4>References</h4>
                        <div className="reference-list">
                          {exp.references.map((ref, i) => (
                            <div key={i} className="reference-item">
                              <span className="ref-name">{ref.name}</span>
                              <span className="ref-contact">{ref.contact}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills Overview */}
        <div className="skills-overview">
          <h3>Technical Skills</h3>
          <div className="skills-grid">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                className="skill-category"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h4>{category.category}</h4>
                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="featured-projects">
          <h3>Featured Projects</h3>
          <p className="projects-intro">
            Here are some of the projects I've worked on. Check out my full portfolio for more details.
          </p>
          <div className="projects-grid">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="project-content">
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="btn btn-sm btn-primary" style={{ marginRight: '0.5rem', marginBottom: '0.25rem' }}>{tech}</span>
                    ))}
                  </div>
                  <Link to={project.link} className="btn btn-primary">
                    View Project <FaArrowRight style={{ marginLeft: '0.5rem', fontSize: '1rem' }} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="view-all-projects">
            <Link to="/projects" className="btn btn-primary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Experience;
