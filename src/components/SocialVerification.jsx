import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaLock, FaUserShield } from 'react-icons/fa';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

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
            const response = await fetch(`${API_BASE}/api/verify-social`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setLinks(data.links);
                setIsVerified(true);
                setStatus('success');
                setTimeout(() => setShowModal(false), 1500);
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="social-verification-container">
            {!isVerified ? (
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-outline reveal-btn"
                >
                    <FaLock /> Request Access to Socials
                </button>
            ) : (
                <motion.div
                    className="social-links-unlocked"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <a href={links.github} target="_blank" rel="noreferrer" className="social-icon">
                        <FaGithub />
                    </a>
                    <a href={links.linkedin} target="_blank" rel="noreferrer" className="social-icon">
                        <FaLinkedin />
                    </a>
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
                                <p>Verify to access my social handles.</p>
                            </div>

                            <form onSubmit={handleVerify} className="verification-form">
                                <div className="form-group">
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        required
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                    />
                                </div>

                                <div className="form-group">
                                    <input
                                        type="text"
                                        placeholder="@username or profile link"
                                        required
                                        value={formData.handle}
                                        onChange={(e) =>
                                            setFormData({ ...formData, handle: e.target.value })
                                        }
                                    />
                                </div>

                                <div className="form-group">
                                    <select
                                        required
                                        value={formData.reason}
                                        onChange={(e) =>
                                            setFormData({ ...formData, reason: e.target.value })
                                        }
                                    >
                                        <option value="">Select reason</option>
                                        <option value="recruiter">Recruiter</option>
                                        <option value="freelance">Freelance</option>
                                        <option value="collaboration">Collaboration</option>
                                    </select>
                                </div>

                                <div className="modal-actions">
                                    <button
                                        type="button"
                                        className="btn-text"
                                        onClick={() => setShowModal(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={status === 'verifying'}
                                    >
                                        {status === 'verifying' ? 'Verifying…' : 'Verify'}
                                    </button>
                                </div>

                                {status === 'error' && (
                                    <p className="error-msg">Verification failed.</p>
                                )}
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SocialVerification;