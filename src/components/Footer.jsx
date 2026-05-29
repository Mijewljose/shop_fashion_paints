import React from 'react';
import { Mail, Phone, MapPin, Globe, Share2, MessageSquare } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" style={{ padding: '5rem 0', background: '#070b14', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
                <div>
                    <h3 style={{ marginBottom: '1.5rem', color: 'white' }}>Fashion Paints & Hardwares</h3>
                    <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
                        Your one-stop destination for premium decorative paints and high-quality hardware solutions.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Share2 size={20} style={{ cursor: 'pointer', color: '#94a3b8' }} />
                        <Globe size={20} style={{ cursor: 'pointer', color: '#94a3b8' }} />
                        <MessageSquare size={20} style={{ cursor: 'pointer', color: '#94a3b8' }} />
                    </div>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', color: 'white' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><a href="#paints" style={footerLinkStyle}>Asian Paints</a></li>
                        <li><a href="#paints" style={footerLinkStyle}>Berger Paints</a></li>
                        <li><a href="#hardware" style={footerLinkStyle}>Hardware Tools</a></li>
                        <li><a href="#" style={footerLinkStyle}>White Cement</a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', color: 'white' }}>Contact Details</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={contactItemStyle}>
                            <Phone size={18} color="var(--primary)" />
                            <span>+91 98765 43210</span>
                        </div>
                        <div style={contactItemStyle}>
                            <Mail size={18} color="var(--primary)" />
                            <span>support@fashionpaints.com</span>
                        </div>
                        <div style={contactItemStyle}>
                            <MapPin size={18} color="var(--primary)" />
                            <span>123, Paint Street, Hardware Market, Kochi, Kerala</span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '4rem', paddingBottom: '2rem', color: '#64748b', fontSize: '0.8rem' }}>
                &copy; 2026 Fashion Paints and Hardwares. All rights reserved.
            </div>
        </footer>
    );
};

const footerLinkStyle = {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s ease'
};

const contactItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    color: '#94a3b8',
    fontSize: '0.9rem'
};

export default Footer;
