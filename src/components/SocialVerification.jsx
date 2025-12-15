import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaLock, FaUserShield } from 'react-icons/fa';

const SocialVerification = () => {
    const [isVerified, setIsVerified] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', handle: '', reason: '' });
    const [status, setStatus] = useState('');
    const [links, setLinks] = useState(null);

    const handleVerify = async (e) => {
        e.preventDefault();
        setStatus('verifying');

        try {
            // Production vs Development URL
            const apiUrl = `${import.meta.env.VITE_API_BASE}/api/verify-social`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('success');
                setIsVerified(true);
                setLinks(data.links);
                setTimeout(() => setShowModal(false), 1500);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <div className="social-verification-container">
            {!isVerified ? (
                <button onClick={() => setShowModal(true)} className="btn btn-outline reveal-btn">
                    <FaLock /> Request Access to Socials
                </button>
            ) : (
                <motion.div
                    className="social-links-unlocked"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <a href={links.github} target="_blank" rel="noopener noreferrer" className="social-icon"><FaGithub /></a>
                    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin /></a>
                    <a href="#" className="social-icon"><FaInstagram /></a>
                    <a href="mailto:aayushysirsolkar786@gmail.com" className="social-icon"><FaEnvelope /></a>
                </motion.div>
            )}

            <AnimatePresence>
                {showModal && (
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="modal-content verification-modal"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                        >
                            <div className="modal-header">
                                <FaUserShield className="shield-icon" />
                                <h3>Identity Verification</h3>
                                <p>To prevent spam, please verify your identity to access my social handles.</p>
                            </div>

                            {!isVerified ? (
                                <form onSubmit={handleVerify} className="verification-form">
                                    <div className="form-group">
                                        <label>Your Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Your LinkedIn/GitHub Handle</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.handle}
                                            onChange={e => setFormData({ ...formData, handle: e.target.value })}
                                            placeholder="@username"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Reason for Connection</label>
                                        <select
                                            value={formData.reason}
                                            onChange={e => setFormData({ ...formData, reason: e.target.value })}
                                            required
                                        >
                                            <option value="">Select a reason...</option>
                                            <option value="recruiter">Recruitment / Hiring</option>
                                            <option value="freelance">Freelance Project</option>
                                            <option value="collaboration">Collaboration</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div className="modal-actions">
                                        <button type="button" onClick={() => setShowModal(false)} className="btn-text">Cancel</button>
                                        <button type="submit" className="btn btn-primary" disabled={status === 'verifying'}>
                                            {status === 'verifying' ? 'Verifying...' : 'Verify Identity'}
                                        </button>
                                    </div>
                                    {status === 'error' && (
                                        <p className="error-msg">
                                            Verification failed.
                                            Use <b>@username</b> or a full GitHub/LinkedIn profile link.
                                        </p>
                                    )}
                                </form>
                            ) : (
                                <div className="success-view">
                                    <p>Identity Verified! Unlocking links...</p>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SocialVerification;
