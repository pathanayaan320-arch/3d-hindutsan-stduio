import { Suspense, useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  ScrollControls, 
  Scroll, 
  useScroll, 
  Stars,
  ContactShadows,
  Environment
} from "@react-three/drei";
import * as THREE from "three";
import { Bloom, DepthOfField, EffectComposer, Vignette, Noise } from "@react-three/postprocessing";
import Motorcycle from "./Motorcycle";
import { ReviewsSection, PricingSection, BookingForm, FAQSection, Footer, GallerySection, Loader, FloatingActions, LocationSection } from "./Sections";
import { WORKSHOP_DATA } from "../types";
import { motion, AnimatePresence } from "motion/react";

import { Sphere } from "@react-three/drei";

function FloatingDebris() {
  const meshRefs = useRef<THREE.Group>(null!);
  const count = 150;
  
  const debris = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 40
      ] as [number, number, number],
      speed: 0.02 + Math.random() * 0.1,
      rotationSpeed: Math.random() * 0.005,
      scale: 0.005 + Math.random() * 0.02
    }));
  }, []);

  useFrame((state) => {
    if (!meshRefs.current) return;
    meshRefs.current.children.forEach((child, i) => {
      child.position.y += Math.sin(state.clock.elapsedTime * debris[i].speed) * 0.0005;
      child.rotation.x += debris[i].rotationSpeed;
      child.rotation.y += debris[i].rotationSpeed;
    });
  });

  return (
    <group ref={meshRefs}>
      {debris.map((item, i) => (
        <Sphere key={i} args={[1, 8, 8]} position={item.position} scale={item.scale}>
          <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={0.5} transparent opacity={0.3} />
        </Sphere>
      ))}
    </group>
  );
}

function Rig() {
  const scroll = useScroll();
  const motorcycleRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    // Dramatic camera positions for 12 pages - Optimized for mobile aspect ratios
    const isMobile = state.viewport.width < 10;
    const mobileFactor = isMobile ? 1.6 : 1;

    const positions = [
      new THREE.Vector3(12 * mobileFactor, 5 * mobileFactor, 12 * mobileFactor),     // 0: Hero
      new THREE.Vector3(3.5 * mobileFactor, 0.4, 0.5),  // 1: Engine Zoom
      new THREE.Vector3(0.5, -0.2, 4.5 * mobileFactor), // 2: Brakes Close
      new THREE.Vector3(-3.5 * mobileFactor, -0.2, -1.5), // 3: Chain Side
      new THREE.Vector3(8 * mobileFactor, 3 * mobileFactor, 0),      // 4: Gallery Transition
      new THREE.Vector3(12 * (isMobile ? 1.2 : 1), 8 * mobileFactor, -12 * mobileFactor),   // 5: Final
    ];

    const targets = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, -0.3, 0),
      new THREE.Vector3(0, -0.5, 2),
      new THREE.Vector3(0, -0.5, -1),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, 0),
    ];

    let currentPos = new THREE.Vector3();
    let currentTarget = new THREE.Vector3();

    // Mapping 12 pages to camera beats
    if (scroll.offset < 0.1) {
      const t = scroll.range(0, 0.1);
      currentPos.lerpVectors(positions[0], positions[1], t);
      currentTarget.lerpVectors(targets[0], targets[1], t);
    } else if (scroll.offset < 0.2) {
      const t = scroll.range(0.1, 0.1);
      currentPos.lerpVectors(positions[1], positions[2], t);
      currentTarget.lerpVectors(targets[1], targets[2], t);
    } else if (scroll.offset < 0.3) {
      const t = scroll.range(0.2, 0.1);
      currentPos.lerpVectors(positions[2], positions[3], t);
      currentTarget.lerpVectors(targets[2], targets[3], t);
    } else if (scroll.offset < 0.4) {
      const t = scroll.range(0.3, 0.1);
      currentPos.lerpVectors(positions[3], positions[4], t);
      currentTarget.lerpVectors(targets[3], targets[4], t);
    } else {
      const t = scroll.range(0.4, 0.6);
      currentPos.lerpVectors(positions[4], positions[5], t);
      currentTarget.lerpVectors(targets[4], targets[5], t);
    }

    state.camera.position.lerp(currentPos, 0.04);
    state.camera.lookAt(currentTarget);

    if (motorcycleRef.current) {
       motorcycleRef.current.rotation.y = THREE.MathUtils.lerp(motorcycleRef.current.rotation.y, state.pointer.x * 0.12, 0.05);
       motorcycleRef.current.rotation.x = THREE.MathUtils.lerp(motorcycleRef.current.rotation.x, state.pointer.y * 0.05, 0.05);
    }
  });

  const isLight = document.documentElement.classList.contains("light");

  return (
    <>
      <color attach="background" args={[isLight ? "#F5F5F7" : "#000000"]} />
      <fog attach="fog" args={[isLight ? "#F5F5F7" : "#000000", 5, 30]} />
      <Stars radius={150} depth={50} count={3000} factor={4} saturation={0} fade speed={0.2} />
      
      <Environment preset={isLight ? "studio" : "night"} />
      
      <spotLight position={[20, 20, 20]} angle={0.25} penumbra={1} intensity={isLight ? 5 : 15} castShadow color="#ffffff" />
      <spotLight position={[-20, 10, -5]} angle={0.25} penumbra={1} intensity={isLight ? 2 : 10} color={isLight ? "#ffffff" : "#ff0000"} />
      <pointLight position={[0, 8, 0]} intensity={5} color="#ffffff" />
      <rectAreaLight width={10} height={10} position={[0, 5, -15]} intensity={5} color="#ffffff" />
      <ambientLight intensity={isLight ? 0.8 : 0.2} />

      <group ref={motorcycleRef}>
        <Motorcycle />
        <FloatingDebris />
      </group>

      <ContactShadows 
        position={[0, -1.1, 0]} 
        opacity={isLight ? 0.4 : 0.9} 
        scale={30} 
        blur={2} 
        far={15} 
        color="#000000"
      />

      <EffectComposer multisampling={8}>
        <Bloom luminanceThreshold={isLight ? 0.8 : 0.4} mipmapBlur intensity={isLight ? 1 : 2} radius={0.6} />
        <DepthOfField 
          focusDistance={0.01} 
          focalLength={0.04} 
          bokehScale={isLight ? 4 : 8} 
          height={480} 
        />
        <Vignette eskil={false} offset={0.1} darkness={isLight ? 0.8 : 1.2} />
        <Noise opacity={isLight ? 0.01 : 0.03} />
      </EffectComposer>
    </>
  );
}

export default function Experience() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-screen bg-editorial-bg transition-colors duration-500 overflow-hidden font-sans selection:bg-accent selection:text-editorial-bg">
      <AnimatePresence>
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!loading && <FloatingActions />}
      
      <Canvas shadows camera={{ position: [12, 5, 12], fov: 30 }}>
        <Suspense fallback={null}>
          <ScrollControls pages={16} damping={0.1}>
            <Rig />
            
            <Scroll html>
              {/* Section 1: Hero */}
              <section className="h-screen flex flex-col justify-center px-8 md:px-32 relative">
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-5xl"
                >
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="w-24 md:w-48 h-1 md:h-1.5 bg-accent mb-8 md:mb-12 origin-left shadow-[0_0_25px_rgba(var(--accent-rgb),0.6)]" 
                  />
                  <h1 className="text-[14vw] md:text-[12vw] font-display font-black text-editorial-text mb-6 leading-[0.75] tracking-tighter uppercase whitespace-normal md:whitespace-nowrap transition-colors duration-500">
                    HINDUSTAN<br/>
                    <span className="text-accent italic font-serif lowercase tracking-normal">Motorcycle</span>
                  </h1>
                  <p className="text-gray-500 dark:text-gray-500 light:text-gray-600 text-[10px] md:text-lg uppercase tracking-[0.4em] md:tracking-[0.6em] font-mono font-bold max-w-xl border-l-[2px] md:border-l-[3px] border-accent/30 pl-6 md:pl-8 space-y-4">
                    Restoring the legendary spirit. Premium mechanical studio by Irfan.
                  </p>
                </motion.div>
                
                <div className="absolute left-8 md:left-32 bottom-20 flex gap-12 font-mono text-[8px] md:text-[10px] text-gray-600 uppercase tracking-widest">
                   <div className="flex flex-col gap-1">
                      <span className="text-editorial-text font-black">EST. 2008</span>
                      <span>Lucknow, India</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-editorial-text font-black">SERVICES</span>
                      <span>Engine / Detail / Restoration</span>
                   </div>
                </div>
              </section>

              {/* Section 2: Engine */}
              <section className="h-screen flex items-center justify-end px-12 md:px-48">
                <motion.div 
                   initial={{ opacity: 0, y: 50 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.8 }}
                   className="max-w-xl text-right"
                >
                  <span className="text-[14px] uppercase tracking-[0.5em] text-accent font-black mb-6 block">PHASE 01 / POWER</span>
                  <h2 className="text-8xl md:text-[10rem] font-display font-black text-editorial-text mb-10 leading-none uppercase tracking-tighter transition-colors duration-500">ENGINE</h2>
                  <p className="text-gray-400 light:text-gray-700 leading-[1.8] text-xl font-light max-w-md ml-auto">
                    The mechanical pulse of your machine. We perform surgical-grade engine restorations for peak performance.
                  </p>
                  <motion.div className="mt-12 w-full h-px bg-gradient-to-l from-accent to-transparent" />
                </motion.div>
              </section>

              {/* Section 3: Brakes */}
              <section className="h-screen flex items-center px-12 md:px-48">
                <motion.div 
                   initial={{ opacity: 0, y: 50 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.8 }}
                   className="max-w-xl"
                >
                  <span className="text-[14px] uppercase tracking-[0.5em] text-accent font-black mb-6 block">PHASE 02 / CONTROL</span>
                  <h2 className="text-8xl md:text-[10rem] font-display font-black text-editorial-text mb-10 leading-none uppercase tracking-tighter transition-colors duration-500">BRAKES</h2>
                  <p className="text-gray-400 light:text-gray-700 leading-[1.8] text-xl font-light max-w-md">
                    Technical authority over velocity. High-performance braking systems calibrated for structural perfection.
                  </p>
                  <motion.div className="mt-12 w-full h-px bg-gradient-to-r from-accent to-transparent" />
                </motion.div>
              </section>

              {/* Section 4: Drive */}
              <section className="h-screen flex items-center justify-end px-12 md:px-48">
                <motion.div 
                   initial={{ opacity: 0, y: 50 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.8 }}
                   className="max-w-xl text-right"
                >
                  <span className="text-[14px] uppercase tracking-[0.5em] text-accent font-black mb-6 block">PHASE 03 / KINETICS</span>
                  <h2 className="text-8xl md:text-[10rem] font-display font-black text-editorial-text mb-10 leading-none uppercase tracking-tighter transition-colors duration-500">DRIVE</h2>
                  <p className="text-gray-400 light:text-gray-700 leading-[1.8] text-xl font-light max-w-md ml-auto">
                    Fluidity in motion. We ensure zero friction loss between your intent and the road.
                  </p>
                  <motion.div className="mt-12 w-full h-px bg-gradient-to-l from-accent to-transparent" />
                </motion.div>
              </section>

              {/* Transition to deep content */}
              <div className="h-[100vh]" />
              
              <GallerySection />
              <ReviewsSection />
              <PricingSection />
              <BookingForm />
              <FAQSection />
              <LocationSection />
              
              {/* Final CTA */}
              <section className="h-screen flex items-center justify-center px-6 md:px-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-accent/2 pointer-events-none" />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="max-w-5xl text-center bg-surface-color backdrop-blur-[80px] p-20 md:p-32 border border-border-color relative z-10 transition-colors duration-500"
                >
                  <h2 className="text-7xl md:text-9xl font-display font-black text-editorial-text mb-12 tracking-tighter leading-[0.85] uppercase transition-colors duration-500">YOUR MACHINE<br/>DESERVES<br/><span className="text-accent italic font-serif lowercase tracking-normal">More</span></h2>
                  <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-12 md:mt-16 md:scale-110">
                    <a 
                      href={`tel:${WORKSHOP_DATA.phone.replace(/\D/g, '')}`}
                      className="w-full md:w-auto bg-accent text-selection-text px-20 py-7 font-black uppercase text-sm tracking-[0.4em] hover:bg-editorial-text transition-all shadow-[0_25px_70px_rgba(var(--accent-rgb),0.5)]"
                    >
                      Call Operator
                    </a>
                    <a 
                      href="#book"
                      className="w-full md:w-auto border-2 border-border-color text-editorial-text px-20 py-7 font-black uppercase text-sm tracking-[0.4em] hover:bg-editorial-text hover:text-editorial-bg transition-all"
                    >
                      Reserve Slot
                    </a>
                  </div>
                </motion.div>
              </section>

              <Footer />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
