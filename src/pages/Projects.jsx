import { useRef, useState } from 'react';
import { useIntersectionObserver } from '../utils/animations';
import ProjectModal from '../components/ProjectModal';
import { motion } from 'framer-motion';

// Inline SVG card art, so images never depend on an external placeholder service.
const placeholderImage = (title) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f2027"/><stop offset="1" stop-color="#2c5364"/></linearGradient></defs><rect width="400" height="250" fill="url(#g)"/><text x="200" y="135" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#00d4ff" text-anchor="middle">${title.replace(/&/g, '&amp;')}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const Projects = () => {
  const sectionRef = useRef();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useIntersectionObserver(sectionRef, (entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });

  const projects = [
    {
      id: 1,
      title: 'Task Tracker',
      summary: 'To-do app with add, edit, delete and complete.',
      description: 'A simple and efficient task tracking app for managing your to-dos with add, edit, delete, and mark complete features.',
      image: placeholderImage('Task Tracker'),
      techStack: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveLink: 'https://task-4-4-starter-tan.vercel.app/',
    },
    {
      id: 2,
      title: 'Converter Hub',
      summary: 'Number converter for binary, decimal, hex and more.',
      description: 'Multi-purpose number converter supporting binary, decimal, hexadecimal, and more conversions with a clean UI.',
      image: placeholderImage('Converter Hub'),
      techStack: ['React', 'Vite', 'JavaScript'],
      liveLink: 'https://converter-hub-one.vercel.app/',
      githubLink: 'https://github.com/MRNMT/converter-hub',
    },
    {
      id: 3,
      title: 'Workshop Display',
      summary: 'Workshop objects with filtering, search and management.',
      description: 'Dynamic display and management of workshop objects with filtering, searching, and interactive features.',
      image: placeholderImage('Workshop Display'),
      techStack: ['React', 'Vite', 'JavaScript', 'CSS'],
      liveLink: 'https://workshop-object-display-lac.vercel.app/',
    },
    {
      id: 19,
      title: 'AgentMrNMT - AI Forex Trading Dashboard',
      summary: 'Live AI forex signals on web and Android, refreshed every 30 minutes.',
      description: 'A live AI signal dashboard (web app plus Android app) that refreshes trading signals every 30 minutes during market hours, with a 7-day free-trial sign-up.',
      image: placeholderImage('AgentMrNMT'),
      techStack: ['Web App', 'Android', 'AI Signals', 'Vercel'],
      liveLink: 'https://agent-mr-nmt.vercel.app',
    },
    {
      id: 20,
      title: 'LS Luxury Strands',
      summary: 'Full-stack luxury hair store with AI styling, Yoco payments, order tracking and an admin dashboard.',
      description: 'Full-stack e-commerce store for luxury hair and wigs. Customers can register, build bundles, get AI styling recommendations from Gemini, pay securely through Yoco, receive order emails and track their orders. Includes an admin dashboard for managing orders, shipping, products, promo codes and sales stats.',
      image: placeholderImage('LS Luxury Strands'),
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Gemini AI'],
      liveLink: 'https://lsluxurystrandside.onrender.com/',
    },
    {
      id: 4,
      title: 'Collaborative Code Review Platform',
      summary: 'Platform for teams to review code together.',
      description: 'A platform for teams to collaborate on reviewing code.',
      image: placeholderImage('Collaborative Code Review Platform'),
      techStack: ['TypeScript'],
      githubLink: 'https://github.com/MRNMT/Collaborative-Code-Review-Platform',
    },
    {
      id: 5,
      title: 'Async Weather & News Dashboard',
      summary: 'Async weather and news dashboard in TypeScript.',
      description: 'A dashboard that asynchronously fetches and displays weather and news data.',
      image: placeholderImage('Async Weather & News Dashboard'),
      techStack: ['TypeScript', 'REST APIs'],
      githubLink: 'https://github.com/MRNMT/Async-Weather-News-Dashboard',
    },
    {
      id: 6,
      title: 'Weather Application',
      description: 'A weather app showing current conditions for searched locations.',
      image: placeholderImage('Weather Application'),
      techStack: ['TypeScript', 'REST APIs'],
      liveLink: 'https://task-4-weather-application.vercel.app',
      githubLink: 'https://github.com/MRNMT/Task-4-Weather-Application',
    },
    {
      id: 7,
      title: 'Shopping List App',
      description: 'A mobile shopping list app for adding, editing and checking off items.',
      image: placeholderImage('Shopping List App'),
      techStack: ['React Native', 'TypeScript'],
      githubLink: 'https://github.com/MRNMT/Task-5-Shopping-List-App',
    },
    {
      id: 8,
      title: 'Shopping List API',
      description: 'A backend API powering the shopping list app.',
      image: placeholderImage('Shopping List API'),
      techStack: ['TypeScript', 'Node.js', 'REST APIs'],
      githubLink: 'https://github.com/MRNMT/Shopping-List-API',
    },
    {
      id: 9,
      title: 'React Native Notes App',
      description: 'A mobile notes app for creating and managing notes.',
      image: placeholderImage('React Native Notes App'),
      techStack: ['React Native', 'TypeScript'],
      githubLink: 'https://github.com/MRNMT/react-native-notes-app',
    },
    {
      id: 10,
      title: 'React Native Audio Recorder',
      description: 'A mobile app for recording and playing back audio.',
      image: placeholderImage('React Native Audio Recorder'),
      techStack: ['React Native', 'JavaScript'],
      githubLink: 'https://github.com/MRNMT/React-Native-Audio-Recorder',
    },
    {
      id: 11,
      title: 'React Native UI Challenge',
      summary: 'Mobile UI build exploring React Native layouts.',
      description: 'A mobile UI build exploring layout and component design in React Native.',
      image: placeholderImage('React Native UI Challenge'),
      techStack: ['React Native', 'TypeScript'],
      githubLink: 'https://github.com/MRNMT/react-native-ui-challenge',
    },
    {
      id: 12,
      title: 'Library Management API',
      description: 'A REST API for managing library books and members.',
      image: placeholderImage('Library Management API'),
      techStack: ['TypeScript', 'Node.js', 'PostgreSQL'],
      githubLink: 'https://github.com/MRNMT/Labrary-api',
    },
    {
      id: 13,
      title: 'Library Management System',
      summary: 'Library database design built on PostgreSQL.',
      description: 'A library management database design built on PostgreSQL.',
      image: placeholderImage('Library Management System'),
      techStack: ['PostgreSQL', 'SQL'],
      githubLink: 'https://github.com/MRNMT/Library-Management-System-PostgreSQL-',
    },
    {
      id: 14,
      title: 'World Cup Database',
      summary: 'PostgreSQL database of World Cup games and teams.',
      description: 'A relational PostgreSQL database of World Cup games and teams, with scripts to insert and query the data.',
      image: placeholderImage('World Cup Database'),
      techStack: ['PostgreSQL', 'Bash'],
      githubLink: 'https://github.com/MRNMT/worldcup-database',
    },
    {
      id: 15,
      title: 'Salon Appointment Scheduler',
      summary: 'Command-line salon booking system on PostgreSQL.',
      description: 'A command-line salon booking system backed by PostgreSQL.',
      image: placeholderImage('Salon Appointment Scheduler'),
      techStack: ['PostgreSQL', 'Bash'],
      githubLink: 'https://github.com/MRNMT/Build-a-Salon-Appointment-Scheduler',
    },
    {
      id: 16,
      title: 'Periodic Table Database',
      description: 'A PostgreSQL database of chemical elements with a Bash lookup script.',
      image: placeholderImage('Periodic Table Database'),
      techStack: ['PostgreSQL', 'Bash'],
      githubLink: 'https://github.com/MRNMT/Build-a-Periodic-Table-Database',
    },
    {
      id: 17,
      title: 'Celestial Bodies Database',
      description: 'A PostgreSQL database modelling galaxies, stars, planets and moons.',
      image: placeholderImage('Celestial Bodies Database'),
      techStack: ['PostgreSQL', 'SQL'],
      githubLink: 'https://github.com/MRNMT/Build-a-Celestial-Bodies-Database',
    },
    {
      id: 18,
      title: 'Number Guessing Game',
      description: 'A command-line number guessing game that tracks player stats.',
      image: placeholderImage('Number Guessing Game'),
      techStack: ['Bash', 'PostgreSQL'],
      githubLink: 'https://github.com/MRNMT/-Number-Guessing-Game',
    },
  ];

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <motion.section
        ref={sectionRef}
        className="section"
        id="projects"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>
        <motion.div
          className="projects-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              onClick={() => openModal(project)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                  }}
                  loading="lazy"
                />
              )}
              <h3 style={{ color: 'var(--accent, #00d4ff)', marginBottom: '0.5rem' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-secondary, #ccc)', marginBottom: '1rem', lineHeight: 1.5 }}>
                {project.summary || project.description}
              </p>
              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ color: 'var(--text-primary, #fff)', margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Tech Stack:</h4>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                  {project.techStack.map((tech) => (
                    <li key={tech}>
                      <span className="btn btn-sm btn-primary" style={{ padding: '0.25rem 0.6rem', borderRadius: '12px' }}>
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    Live
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
        <ProjectModal isOpen={isModalOpen} onClose={closeModal} project={selectedProject} />
      </motion.section>
    </motion.main>
  );
};

export default Projects;
