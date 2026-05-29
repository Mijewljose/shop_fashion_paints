import React from 'react';
import { motion } from 'framer-motion';
import { Hammer, CircleDot, Layers, Settings, Wrench } from 'lucide-react';

const hardwareItems = [
    { name: 'Power Hammer', icon: <Hammer />, desc: 'Heavy-duty steel hammers for professionals.' },
    { name: 'Precision Screwdrivers', icon: <Settings />, desc: 'All types and sizes available.' },
    { name: 'Industrial Pliers', icon: <Wrench />, desc: 'High-grip pliers with ergonomic handles.' },
    { name: 'Galvanized Nails', icon: <CircleDot />, desc: 'Rust-resistant nails of all lengths.' },
    { name: 'Premium White Cement', icon: <Layers />, desc: 'Quick-dry high-strength formula.' },
];

const HardwareShowcase = () => {
    const sparkles = Array.from({ length: 15 });

    return (
        <section id="hardware" style={{ padding: '8rem 0', background: 'rgba(255,255,255,0.02)', position: 'relative', overflow: 'hidden' }}>
            {/* Background splashes */}
            <div className="paint-splash" style={{ top: '10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, var(--primary), transparent)', opacity: 0.1 }}></div>

            {/* Sparkles */}
            {sparkles.map((_, i) => (
                <div
                    key={i}
                    className="sparkle"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        transform: `scale(${Math.random() * 0.7})`
                    }}
                ></div>
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>General Hardware</h2>
                    <p style={{ color: '#94a3b8' }}>Everything you need for construction and maintenance under one roof.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <img
                            src="/assets/hardware.png"
                            alt="Hardware Tools"
                            style={{ width: '100%', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                        />
                    </motion.div>

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {hardwareItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card"
                                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem' }}
                            >
                                <div style={{ background: 'var(--primary)', padding: '0.8rem', borderRadius: '12px' }}>
                                    {item.icon}
                                </div>
                                <div>
                                    <h4 style={{ marginBottom: '0.3rem' }}>{item.name}</h4>
                                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HardwareShowcase;
