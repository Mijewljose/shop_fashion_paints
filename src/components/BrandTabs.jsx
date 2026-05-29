import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText } from 'lucide-react';

const brands = {
    asian: {
        name: 'Asian Paints',
        logo: '/assets/asian-paints.png',
        colors: [
            { name: 'Royale Luxury', code: 'AP-101', hex: '#e2e8f0' },
            { name: 'Apex Ultima', code: 'AP-204', hex: '#cbd5e1' },
            { name: 'Indigo Blue', code: 'AP-552', hex: '#1e40af' },
            { name: 'Ethereal Green', code: 'AP-901', hex: '#059669' },
            { name: 'Sunset Glow', code: 'AP-332', hex: '#f97316' },
            { name: 'Velvet Pink', code: 'AP-771', hex: '#db2777' },
        ]
    },
    berger: {
        name: 'Berger Paints',
        logo: '/assets/berger-paints.png',
        colors: [
            { name: 'Silk Glamor', code: 'BP-881', hex: '#f1f5f9' },
            { name: 'WeatherCoat', code: 'BP-442', hex: '#94a3b8' },
            { name: 'Sapphire Blue', code: 'BP-221', hex: '#1d4ed8' },
            { name: 'Misty Mint', code: 'BP-115', hex: '#10b981' },
            { name: 'Golden Harvest', code: 'BP-663', hex: '#eab308' },
            { name: 'Ruby Wine', code: 'BP-445', hex: '#9f1239' },
        ]
    }
};

const BrandTabs = () => {
    const [activeTab, setActiveTab] = useState('asian');
    const sparkles = Array.from({ length: 15 });

    return (
        <section id="paints" style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
            {/* Background Splashes */}
            <div className="paint-splash" style={{ top: '20%', left: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, var(--primary), transparent)', opacity: 0.15 }}></div>
            <div className="paint-splash" style={{ bottom: '10%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, var(--secondary), transparent)', opacity: 0.15 }}></div>

            {/* Sparkles */}
            {sparkles.map((_, i) => (
                <div
                    key={i}
                    className="sparkle"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        transform: `scale(${Math.random() * 0.8})`
                    }}
                ></div>
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Our Paint Partners</h2>
                    <p style={{ color: '#94a3b8' }}>Discover a wide variety of paint collections and color codes from India's leading brands.</p>
                </div>

                <div className="tabs-container">
                    <button
                        className={`tab-btn ${activeTab === 'asian' ? 'active' : ''}`}
                        onClick={() => setActiveTab('asian')}
                    >
                        Asian Paints
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'berger' ? 'active' : ''}`}
                        onClick={() => setActiveTab('berger')}
                    >
                        Berger Paints
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', alignItems: 'center' }}>
                            <div style={{ textAlign: 'center' }}>
                                <img src={brands[activeTab].logo} alt={brands[activeTab].name} style={{ width: '100%', borderRadius: '20px', marginBottom: '1.5rem' }} />
                                <h3>{brands[activeTab].name}</h3>
                                <p style={{ color: '#94a3b8', marginTop: '1rem' }}>The leader in decorative paints, offering world-class finishes for every surface of your home.</p>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                    <h4 style={{ fontSize: '1.5rem' }}>Color Book {activeTab === 'asian' ? '2024' : 'Elite'}</h4>
                                    <a
                                        href={activeTab === 'asian' ? '/assets/asian-paints-book.pdf' : '/assets/berger-paints-book.pdf'}
                                        download
                                        className="btn-primary"
                                        style={{ fontSize: '0.8rem', padding: '0.5rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                    >
                                        <FileText size={16} /> Download PDF
                                    </a>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1.5rem' }}>
                                    {brands[activeTab].colors.map((color, index) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ scale: 1.05 }}
                                            style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '15px' }}
                                        >
                                            <div style={{ background: color.hex, width: '100%', height: '80px', borderRadius: '10px', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}></div>
                                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '0.3rem' }}>{color.name}</p>
                                            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{color.code}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default BrandTabs;
