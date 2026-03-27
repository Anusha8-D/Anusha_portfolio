import { useState } from "react";
import "../Styles/Project.css";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 1,
      title: "Automation Dashboard",
      description: "Dashboard to track test cases, KPIs, JIRA automation and reports.",
      fullDetails:<p>Developed a comprehensive Test Automation and Management Platform that enables users to design, execute, and monitor end-to-end software testing workflows. The system supports UI automation, API testing, test data management, and detailed reporting within a unified interface.

Implemented secure authentication with role-based access, allowing users to log in and manage test cases efficiently. Built an interactive dashboard with visual charts to track test execution metrics, including passed/failed cases and overall testing coverage.

Designed a hierarchical Test Utilities module with a container-based (node-like) structure for organizing and storing test cases, improving scalability and maintainability. Integrated Global and Local Test Data management, enabling reusable key-value pairs such as usernames, passwords, and environment-specific configurations.

Developed an XPath management module to simplify element locator handling for UI automation. Built an API testing interface similar to Postman, supporting both manual and automated API execution.

Enabled browser automation workflows, covering navigation, form interactions, and end-to-end testing scenarios. Implemented automated test execution pipelines and report generation with downloadable test reports for analysis.

This platform streamlines the entire testing lifecycle, reducing manual effort and improving testing efficiency across applications.
</p>,
      technologies: ["ReactJS", "angular", "MongoDB", "Chart.js" , "RestaPI'S"],
      link: "#"
    },
    {
      id: 2,
      title: "Enterprise Recovery System",
      description: "Secure platform for file recovery with RBAC, cron jobs, and notifications.",
      fullDetails: "An enterprise-grade file recovery platform featuring Role-Based Access Control (RBAC), automated cron job scheduling, real-time notifications, and audit logging. Designed for secure data recovery operations with compliance in mind.",
      technologies: ["ReactJS", "angular", "MongoDB" , "RestaPI'S"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project-container">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="card"
            onClick={() => setSelectedProject(project)}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <button className="view-btn">View Details</button>
          </div>
        ))}
      </div>

      {/* MODAL POPUP */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>✕</button>
            
            <h2>{selectedProject.title}</h2>
            
            <p className="modal-description">{selectedProject.fullDetails}</p>
            
            <div className="modal-tech">
              <h4>Technologies Used:</h4>
              <div className="tech-tags">
                {selectedProject.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <button className="modal-btn" onClick={() => setSelectedProject(null)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}
