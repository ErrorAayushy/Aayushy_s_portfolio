import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            id: 1,
            title: "Task Manager",
            shortDesc: "Live productivity application.",
            fullDesc: "A fully functional task management application helping users organize their daily workflow.",
            stack: ["React", "Netlify"],
            image: "/assets/task_manager.png", // Local asset
            liveLink: "https://tskmanage.netlify.app/",
            codeLink: "#"
        },
        {
            id: 2,
            title: "Recommendation Engine",
            shortDesc: "Console-based recommendation system.",
            fullDesc: "An intelligent recommendation engine built with Python algorithms to suggest relevant items.",
            stack: ["Python", "Algorithm"],
            image: "/assets/rec_engine.png", // Local asset
            liveLink: "#",
            codeLink: "https://github.com/ErrorAayushy/recommendation_engine"
        },
        {
            id: 3,
            title: "Rec Engine UI",
            shortDesc: "Visual interface for recommendation engine.",
            fullDesc: "The frontend interface for the recommendation engine, visualizing data points and results.",
            stack: ["Frontend", "Visualization"],
            image: "/assets/rec_ui.png", // Local asset
            liveLink: "#",
            codeLink: "https://github.com/ErrorAayushy/recommen_engin"
        },
        {
            id: 4,
            title: "Jharkhand Tourism",
            shortDesc: "Tourism portal website.",
            fullDesc: "A dedicated website showcasing the tourism spots and culture of Jharkhand.",
            stack: ["Web Design", "Frontend"],
            image: "/assets/tourism.png", // Local asset
            liveLink: "#",
            codeLink: "https://github.com/ErrorAayushy/Jharkhand-Tourism"
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Featured Projects
                </motion.h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card"
                            layoutId={`project-${project.id}`}
                            onClick={() => setSelectedProject(project)}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(151, 71, 255, 0.3)' }}
                        >
                            <div className="card-image-wrapper">
                                <div className="card-overlay"></div>
                                <img src={project.image} alt={project.title} loading="lazy" />
                            </div>
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.shortDesc}</p>
                                <div className="project-actions">
                                    <button className="btn-sm">View Details</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            className="modal-content project-modal-content"
                            layoutId={`project-${selectedProject.id}`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="close-btn" onClick={() => setSelectedProject(null)}>
                                <FaTimes />
                            </button>
                            <div className="modal-header-image">
                                <img src={selectedProject.image} alt={selectedProject.title} />
                                <div className="modal-gradient-overlay"></div>
                                <h2>{selectedProject.title}</h2>
                            </div>
                            <div className="modal-body">
                                <p className="modal-desc">{selectedProject.fullDesc}</p>
                                <div className="stack-container">
                                    <h4>Tech Stack</h4>
                                    <div className="stack-list">
                                        {selectedProject.stack.map(tech => (
                                            <span key={tech} className="stack-tag">{tech}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="modal-links">
                                    {selectedProject.liveLink !== "#" && (
                                        <a href={selectedProject.liveLink} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                                            <FaExternalLinkAlt /> View Live
                                        </a>
                                    )}
                                    {selectedProject.codeLink !== "#" && (
                                        <a href={selectedProject.codeLink} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                                            <FaGithub /> View Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
