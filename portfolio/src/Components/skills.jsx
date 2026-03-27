import "../Styles/Skills.css";

export default function Skills() {
  const skills = [
    "Angular",
    "React",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "JIRA",
    "API Testing",
    "Postman",
    "MongoDB",
    "API Integration",
    "AI Integration",
    "Quality Assurance",
    "Writing Test Cases",
    "Debugging",
    "Responsive UI Development",
    "Performance Optimization",
    "WCAG Accessibility Standards" 
  ];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="skills-list">
        {skills.map((skill, index) => (
          <span key={index}>{skill}</span>
        ))}
      </div>
    </section>
  );
}