import { useRef } from 'react';
import { useIntersectionObserver } from '../utils/animations';

const Skills = () => {
  const sectionRef = useRef();

  useIntersectionObserver(sectionRef, (entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });

  const skillCategories = [
    { category: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'React Native'] },
    { category: 'Backend', skills: ['Node.js', 'Express', 'Python', 'Java', 'C/C++'] },
    { category: 'Databases', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'PL/SQL'] },
    { category: 'Architecture & Tools', skills: ['MVC/MVVM', 'REST APIs', 'Git', 'GitHub', 'Postman', 'Linux', 'Agile/Scrum'] },
    { category: 'Specialized', skills: ['TensorFlow (AI/ML)', 'Firebase', 'Redux', 'Cybersecurity', 'POS Systems', 'Figma (UI/UX)', 'Clean Code'] }
  ];

  return (
    <main>
      <section ref={sectionRef} className="section" id="skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.category} className="skill-category">
              <h4>{category.category}</h4>
              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Skills;
