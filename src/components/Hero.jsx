import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, QrCode } from 'lucide-react';

/* ── Luxury Floating Particles ── */
function LuxuryParticles({ count = 60 }) {
  const meshRef = useRef();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const isGold = Math.random() > 0.5;
      temp.push({
        position: [
          (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 8,
        ],
        color: isGold
          ? new THREE.Color('#D4AF37').multiplyScalar(0.8 + Math.random() * 0.4)
          : new THREE.Color('#234B8A').multiplyScalar(0.6 + Math.random() * 0.5),
        size: 0.02 + Math.random() * 0.04,
        speed: 0.1 + Math.random() * 0.3,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return temp;
  }, [count]);

  const positions = useMemo(() => new Float32Array(particles.flatMap(p => p.position)), [particles]);
  const colors = useMemo(() => new Float32Array(particles.flatMap(p => [p.color.r, p.color.g, p.color.b])), [particles]);
  const sizes = useMemo(() => new Float32Array(particles.map(p => p.size)), [particles]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const posArr = geo.attributes.position.array;
    const t = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      posArr[i * 3] = p.position[0] + Math.sin(t * p.speed + p.offset) * 0.5;
      posArr[i * 3 + 1] = p.position[1] + Math.cos(t * p.speed * 0.7 + p.offset) * 0.3;
      posArr[i * 3 + 2] = p.position[2] + Math.sin(t * p.speed * 0.5 + p.offset * 2) * 0.2;
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-color" array={colors} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={sizes} count={count} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Soft Light Rays ── */
function SoftLightRays() {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = clock.getElapsedTime() * 0.02;
      meshRef.current.material.opacity = 0.03 + Math.sin(clock.getElapsedTime() * 0.3) * 0.015;
    }
  });

  return (
    <mesh ref={meshRef} position={[2, 1, -3]}>
      <planeGeometry args={[20, 20]} />
      <meshBasicMaterial
        color="#D4AF37"
        transparent
        opacity={0.04}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ── Hero Three.js Scene ── */
function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true }}
    >
      <ambientLight intensity={0.2} />
      <LuxuryParticles />
      <SoftLightRays />
    </Canvas>
  );
}

/* ── Hero Section ── */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-dark-navy"
    >
      {/* Gradient BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/95 to-royal-blue/30" />

      {/* Subtle radial glow */}
      <div className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(35,75,138,0.4) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(212,175,55,0.1) 0%, transparent 50%)',
        }}
      />

      {/* Three.js Canvas */}
      <HeroScene />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-luxury-gold text-sm tracking-[0.3em] uppercase font-poppins mb-6"
        >
          Welcome To
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-playfair text-white text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
        >
          The Allen{' '}
          <span className="gold-shimmer">Restaurant</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-white/70 font-poppins text-lg sm:text-xl mt-6 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Experience Exceptional Dining
          <br />
          In A Space Designed For Memories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link to="/menu" className="btn-luxury btn-luxury-primary">
            Explore Menu <ArrowRight size={16} />
          </Link>
          <Link to="/menu/table-08" className="btn-luxury btn-luxury-outline">
            <QrCode size={16} /> Scan & Order
          </Link>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-poppins">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-luxury-gold rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
