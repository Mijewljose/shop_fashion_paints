import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    const sparkles = Array.from({ length: 20 });

    return (
        <section className="hero" style={{ paddingTop: '10rem', paddingBottom: '5rem', position: 'relative', overflow: 'hidden' }}>
            {/* Sprints of colors / Paint splashes */}
            <div className="paint-splash" style={{ top: '-10%', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--primary), transparent)' }}></div>
            <div className="paint-splash" style={{ bottom: '10%', right: '-5%', width: '500px', height: '500px', background: 'radial-gradient(circle, var(--secondary), transparent)' }}></div>
            <div className="paint-splash" style={{ top: '20%', right: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, #fcd34d, transparent)', opacity: 0.2 }}></div>

            {/* Sparkles */}
            {sparkles.map((_, i) => (
                <div
                    key={i}
                    className="sparkle"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        transform: `scale(${Math.random()})`
                    }}
                ></div>
            ))}

            <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize: '4.5rem',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(to right, #ffffff, #fbbf24, #f97316)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}
                >
                    Bring Vibrance to Life <br /> with Premium Shades
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '700px', margin: '0 auto 2.5rem' }}
                >
                    Premium Asian Paints and Berger Paints collections alongside high-quality hardware tools for your dream home renovation.
                </motion.p>

                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <a href="#paints" className="btn-primary">Explore Collections</a>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ marginTop: '5rem' }}
                >
                    <img src="/assets/asian-paints.png" alt="Showcase" style={{ width: '100%', maxWidth: '800px', borderRadius: '30px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }} />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
