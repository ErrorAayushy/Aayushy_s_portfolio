import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaLaptopCode, FaRocket, FaTimes } from 'react-icons/fa';

const About = () => {
    const [selectedCard, setSelectedCard] = useState(null);

    const cards = [
        {
            icon: <FaCode />,
            title: "What I know",
            desc: "HTML, CSS, JavaScript, React, Python/Flask, Git",
            details: "I have a strong command over modern web technologies. My core stack includes React for dynamic user interfaces and Python (Flask) for robust backend systems. I am proficient in version control using Git and have experience integrating third-party APIs."
        },
        {
            icon: <FaLaptopCode />,
            title: "What I can do",
            desc: "Frontend UI/UX, Backend logic, API Integration",
            details: "I can transform design mockups into pixel-perfect, responsive websites. On the server side, I build secure REST APIs, manage databases, and implement authentication systems. I focus on creating seamless experiences from the database to the pixels on the screen."
        },
        {
            icon: <FaRocket />,
            title: "What I can build",
            desc: "Landing pages, Portfolio sites, Web Apps",
            details: "From performance-optimized landing pages that convert, to complex web applications with dashboard analytics. I have built e-commerce frontends, task management systems, and content-rich portfolio sites."
        }
    ];

    return (
        <section id="about" className="section bg-dark">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    About Me
                </motion.h2>
                <div className="about-grid">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            className="card"
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            onClick={() => setSelectedCard(card)}
                            style={{ cursor: 'pointer' }}
                            whileHover={{ y: -5, boxShadow: '0 5px 15px rgba(151, 71, 255, 0.2)' }}
                        >
                            <div className="card-icon">{card.icon}</div>
                            <h3>{card.title}</h3>
                            <p>{card.desc}</p>
                            <span style={{ fontSize: '0.8rem', color: '#9747FF', marginTop: '1rem', display: 'block' }}>Click to read more</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedCard && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCard(null)}
                    >
                        <motion.div
                            className="modal-content"
                            style={{ maxWidth: '500px' }}
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="close-btn" onClick={() => setSelectedCard(null)}>
                                <FaTimes />
                            </button>
                            <div className="modal-body" style={{ textAlign: 'center' }}>
                                <div className="card-icon" style={{ fontSize: '4rem', marginBottom: '1rem' }}>{selectedCard.icon}</div>
                                <h2>{selectedCard.title}</h2>
                                <p style={{ color: '#ccc', lineHeight: '1.8', marginTop: '1rem' }}>{selectedCard.details}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default About;
