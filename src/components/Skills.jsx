import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt, FaTimes } from 'react-icons/fa';
import { SiFlask } from 'react-icons/si';

const Skills = () => {
    const [selectedSkill, setSelectedSkill] = useState(null);

    const skills = [
        { name: "HTML", icon: <FaHtml5 />, level: "90%", desc: "The structural foundation of the web. I use semantic HTML5 for better accessibility and SEO." },
        { name: "CSS", icon: <FaCss3Alt />, level: "85%", desc: "Styling the web with modern CSS3, Flexbox, Grid, and Animations. I rarely use frameworks unless needed, preferring custom designs." },
        { name: "JavaScript", icon: <FaJs />, level: "80%", desc: "The logic of the web. I write ES6+ code to create interactive and dynamic user experiences." },
        { name: "React", icon: <FaReact />, level: "75%", desc: "My primary frontend library. I build component-based UIs with Hooks, Context API, and modern patterns." },
        { name: "Python", icon: <FaPython />, level: "70%", desc: "My backend language of choice. Used for scripting, automation, and building server-side logic." },
        { name: "Flask", icon: <SiFlask />, level: "65%", desc: "A lightweight WSGI web application framework. I use it to build RESTful APIs and handle server-side operations." },
        { name: "Git", icon: <FaGitAlt />, level: "80%", desc: "Version control is essential. I use Git for tracking changes and collaborating on projects via GitHub." },
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    My Skills
                </motion.h2>
                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            className="skill-badge"
                            whileHover={{ scale: 1.05 }}
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            onClick={() => setSelectedSkill(skill)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="skill-icon">{skill.icon}</div>
                            <span>{skill.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedSkill && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedSkill(null)}
                    >
                        <motion.div
                            className="modal-content"
                            style={{ maxWidth: '400px' }}
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="close-btn" onClick={() => setSelectedSkill(null)}>
                                <FaTimes />
                            </button>
                            <div className="modal-body" style={{ textAlign: 'center' }}>
                                <div className="skill-icon" style={{ fontSize: '4rem', marginBottom: '1rem', justifyContent: 'center' }}>{selectedSkill.icon}</div>
                                <h2>{selectedSkill.name}</h2>
                                <p style={{ color: '#ccc', margin: '1rem 0' }}>{selectedSkill.desc}</p>
                                <div style={{ background: '#333', height: '10px', borderRadius: '5px', marginTop: '1rem', overflow: 'hidden' }}>
                                    <div style={{ width: selectedSkill.level, height: '100%', background: '#9747FF' }}></div>
                                </div>
                                <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#9747FF' }}>Proficiency: {selectedSkill.level}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Skills;
