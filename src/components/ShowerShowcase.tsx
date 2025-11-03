import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useScroll, useTransform, motion } from 'framer-motion';
import { Mesh } from 'three';

const MotionMesh = motion.mesh;

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const ShowerShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<Mesh>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotation = useTransform(scrollYProgress, [0, 1], [0, 2 * Math.PI]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1.1]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotation.get();
      meshRef.current.scale.set(scale.get(), scale.get(), scale.get());
    }
  });

  return (
    <div ref={containerRef} className="main-container" style={{ height: '200vh', width: '100vw', display: 'flex', position: 'relative' }}>
      <div className="canvas-container" style={{ position: 'sticky', top: 0, height: '100vh', width: '50vw' }}>
        <Canvas>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <MotionMesh ref={meshRef}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#0070f3" />
          </MotionMesh>
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>
      <motion.div
        className="info-panel"
        style={{ width: '50vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem' }}
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        <motion.h2 variants={textVariants}>AquaModern</motion.h2>
        <motion.h1 variants={textVariants}>UltraClear Shower Cabin</motion.h1>
        <motion.p variants={textVariants}>Elegant minimal design with premium glass and aluminum frame. High durability and seamless installation.</motion.p>
        <motion.h3 variants={textVariants}>₺8.499</motion.h3>
        <motion.button variants={textVariants}>Buy Now</motion.button>
      </motion.div>
    </div>
  );
};

export default ShowerShowcase;
