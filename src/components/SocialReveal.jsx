import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaLock, FaUnlock } from 'react-icons/fa';

const SocialReveal = () => {
    const [isUnlocked, setIsUnlocked] = useState(false);

    const handleUnlock = () => {
        setIsUnlocked(true);
    };

    return (
        <div className="social-reveal-container">
            {!isUnlocked ? (
                <button onClick={handleUnlock} className="btn btn-outline reveal-btn">
                    <FaLock /> Reveal Social Links
                </button>
            ) : (
                <motion.div
                    className="social-links-unlocked"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <a href="https://github.com/ErrorAayushy" target="_blank" rel="noopener noreferrer" className="social-icon"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/aayushy-sirsolkar-1b54a927b/" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin /></a>
                    <a href="#" className="social-icon"><FaInstagram /></a>
                    <a href="mailto:aayushysirsolkar786@gmail.com" className="social-icon"><FaEnvelope /></a>
                </motion.div>
            )}
        </div>
    );
};

export default SocialReveal;
