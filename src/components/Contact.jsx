import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SocialVerification from './SocialVerification';

console.log("VITE_API_BASE =", import.meta.env.VITE_API_BASE);

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            // Check if we are in dev (localhost) or prod
            const apiUrl = `${import.meta.env.VITE_API_BASE}/api/contact`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus(''), 5000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="section">
            <div className="container contact-container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Get In Touch
                </motion.h2>
                <div className="contact-wrapper">
                    <motion.div
                        className="contact-info"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <h3>Let's talk about your project</h3>
                        <p>I'm available for freelance work. Connect with me via email or social media.</p>

                        <SocialVerification />
                    </motion.div>

                    <motion.form
                        className="contact-form"
                        initial={{ x: 20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        onSubmit={handleSubmit}
                    >
                        <div className="form-group">
                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                placeholder="Your Email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <textarea
                                placeholder="Your Message"
                                rows="5"
                                required
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>
                        {status === 'success' && <p className="success-msg" style={{ color: '#4caf50', marginTop: '10px' }}>Message sent successfully!</p>}
                        {status === 'error' && <p className="error-msg" style={{ color: '#f44336', marginTop: '10px' }}>Something went wrong. Please try again.</p>}
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
