import { useMemo } from "react";
import { MeshStandardMaterial } from "three";
import { Cylinder, Box, Sphere } from "@react-three/drei";

export default function Motorcycle() {
  const materials = useMemo(() => ({
    chrome: new MeshStandardMaterial({ 
      color: "#ffffff", 
      metalness: 1, 
      roughness: 0.05, 
      envMapIntensity: 2.5
    }),
    matteBlack: new MeshStandardMaterial({ 
      color: "#080808", 
      metalness: 0.2, 
      roughness: 0.9 
    }),
    paintedRed: new MeshStandardMaterial({
      color: "#990000",
      metalness: 0.8,
      roughness: 0.1,
      envMapIntensity: 2
    }),
    engine: new MeshStandardMaterial({ 
      color: "#1a1a1a", 
      metalness: 0.9, 
      roughness: 0.3,
      emissive: "#ff3300",
      emissiveIntensity: 0.02
    }),
    brake: new MeshStandardMaterial({ 
      color: "#660000", 
      metalness: 1, 
      roughness: 0.1,
    }),
    tyre: new MeshStandardMaterial({ 
      color: "#030303", 
      roughness: 0.95,
      metalness: 0.0
    }),
    leather: new MeshStandardMaterial({
      color: "#111111",
      roughness: 0.7,
      metalness: 0.1
    }),
    glass: new MeshStandardMaterial({
      color: "#ffffff",
      transparent: true,
      opacity: 0.4,
      metalness: 0.1,
      roughness: 0.1,
      emissive: "#ffffff",
      emissiveIntensity: 0.5
    })
  }), []);

  return (
    <group>
      {/* Front Wheel */}
      <group position={[0, -0.5, 2]}>
        <Cylinder args={[0.6, 0.6, 0.3, 32]} rotation={[0, 0, Math.PI / 2]} material={materials.tyre} />
        <Cylinder args={[0.45, 0.45, 0.25, 32]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome} />
        {/* Disc Brake */}
        <Cylinder args={[0.35, 0.35, 0.02, 32]} position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.brake} />
        {/* Spokes */}
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} rotation={[0, 0, (i / 12) * Math.PI * 2]} material={materials.chrome}>
            <boxGeometry args={[0.015, 0.9, 0.04]} />
          </mesh>
        ))}
      </group>

      {/* Rear Wheel */}
      <group position={[0, -0.5, -2]}>
        <Cylinder args={[0.65, 0.65, 0.45, 32]} rotation={[0, 0, Math.PI / 2]} material={materials.tyre} />
        <Cylinder args={[0.48, 0.48, 0.4, 32]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome} />
        {/* Spokes */}
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} rotation={[0, 0, (i / 12) * Math.PI * 2]} material={materials.chrome}>
            <boxGeometry args={[0.02, 0.95, 0.08]} />
          </mesh>
        ))}
      </group>

      {/* Tank */}
      <mesh position={[0, 0.5, 0.3]} scale={[1, 0.85, 1.3]} castShadow>
        <sphereGeometry args={[0.48, 64, 64]} />
        <meshStandardMaterial {...materials.paintedRed} />
      </mesh>
      
      {/* Seat */}
      <group position={[0, 0.45, -0.7]}>
         <mesh castShadow scale={[0.8, 0.3, 1.2]} rotation={[-0.1, 0, 0]}>
            <boxGeometry args={[0.5, 0.2, 1]} />
            <meshStandardMaterial {...materials.leather} />
         </mesh>
      </group>

      {/* Engine Area */}
      <group position={[0, -0.15, 0.1]}>
        <mesh material={materials.engine} castShadow>
          <boxGeometry args={[0.5, 0.7, 0.7]} />
        </mesh>
        {/* Cooling Fins */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={i} position={[0, i * 0.08 - 0.2, 0]} material={materials.chrome}>
            <boxGeometry args={[0.55, 0.015, 0.75]} />
          </mesh>
        ))}
      </group>

      {/* Headlight */}
      <group position={[0, 0.95, 1.6]} rotation={[0.4, 0, 0]}>
        <mesh material={materials.chrome} rotation={[Math.PI / 2, 0, 0]}>
           <cylinderGeometry args={[0.15, 0.15, 0.2, 32]} />
        </mesh>
        <mesh position={[0, 0, 0.11]} material={materials.glass} rotation={[Math.PI / 2, 0, 0]}>
           <sphereGeometry args={[0.14, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <pointLight intensity={5} distance={10} color="#ffffff" position={[0, 0, 0.2]} />
      </group>

      {/* Exhaust System */}
      <group position={[0.3, -0.4, 0]}>
        <mesh material={materials.chrome} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -1.2]}>
           <cylinderGeometry args={[0.08, 0.12, 2.5, 32]} />
        </mesh>
        {/* Header pipe */}
        <mesh material={materials.chrome} rotation={[0, 0, 0]} position={[0, 0.3, 0.5]}>
           <cylinderGeometry args={[0.05, 0.05, 1, 32]} />
        </mesh>
      </group>

      {/* Frame Structure */}
      <group position={[0, 0.2, 0]}>
        <mesh material={materials.matteBlack} rotation={[Math.PI / 2, 0, 0]}>
           <cylinderGeometry args={[0.05, 0.05, 3.5, 16]} />
        </mesh>
      </group>

      {/* Handlebars */}
      <group position={[0, 1.1, 1.2]} rotation={[-0.3, 0, 0]}>
        <mesh material={materials.chrome} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.035, 0.035, 1.6, 32]} />
        </mesh>
        {/* Mirrors */}
        {[0.7, -0.7].map((x, i) => (
          <group key={i} position={[x, 0.1, 0]}>
             <mesh material={materials.chrome} rotation={[0, 0, i === 0 ? -0.5 : 0.5]}>
                <cylinderGeometry args={[0.015, 0.015, 0.3, 16]} />
             </mesh>
             <mesh position={[0, 0.4, 0]} material={materials.chrome}>
                <sphereGeometry args={[0.1, 32, 32]} scale={[1.2, 1, 0.2]} />
             </mesh>
          </group>
        ))}
      </group>

      {/* Chain & Sprocket */}
      <group position={[-0.2, -0.5, -0.5]}>
        <Box args={[0.02, 0.08, 3]} material={materials.matteBlack} />
      </group>
    </group>
  );
}
