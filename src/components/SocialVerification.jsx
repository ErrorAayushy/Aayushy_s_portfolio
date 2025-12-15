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
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <div>
            {!isVerified ? (
                <button onClick={() => setShowModal(true)}>
                    <FaLock /> Request Access to Socials
                </button>
            ) : (
                <div>
                    <a href={links.github} target="_blank"><FaGithub /></a>
                    <a href={links.linkedin} target="_blank"><FaLinkedin /></a>
                </div>
            )}

            <AnimatePresence>
                {showModal && (
                    <motion.div>
                        <motion.div>
                            <FaUserShield />
                            <h3>Identity Verification</h3>

                            <form onSubmit={handleVerify}>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />

                                <input
                                    type="text"
                                    placeholder="@username or profile link"
                                    required
                                    value={formData.handle}
                                    onChange={e => setFormData({ ...formData, handle: e.target.value })}
                                />

                                <select
                                    required
                                    value={formData.reason}
                                    onChange={e => setFormData({ ...formData, reason: e.target.value })}
                                >
                                    <option value="">Select reason</option>
                                    <option value="recruiter">Recruiter</option>
                                    <option value="freelance">Freelance</option>
                                    <option value="collaboration">Collaboration</option>
                                </select>

                                <button type="submit">
                                    {status === 'verifying' ? 'Verifying…' : 'Verify'}
                                </button>

                                {status === 'error' && <p>Verification failed</p>}
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SocialVerification;