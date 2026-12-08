import React, { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { DessertId } from '../../types';
import { DESSERT_MAP } from '../../data/catalog';

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);
  return <primitive object={cloned} scale={0.5} />;
}

/** 1. Pink Jelly Rose (ចាហួយផ្កាកុលាប) */
export function JellyRoseMesh() {
  const outerPetals = 7;
  const innerPetals = 5;

  return (
    <group>
      {/* Soft pastel base */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.23, 0.25, 0.1, 24]} />
        <meshPhysicalMaterial color="#F7B3C5" roughness={0.2} clearcoat={0.75} />
      </mesh>
      {/* Outer ring of curved petals */}
      {Array.from({ length: outerPetals }).map((_, i) => {
        const a = (i * Math.PI * 2) / outerPetals;
        return (
          <mesh
            key={`o-${i}`}
            position={[Math.cos(a) * 0.145, 0.14, Math.sin(a) * 0.145]}
            rotation={[0.35, -a, 0.25]}
            castShadow
          >
            <sphereGeometry args={[0.105, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
            <meshPhysicalMaterial color="#F59AB4" roughness={0.18} clearcoat={0.8} />
          </mesh>
        );
      })}
      {/* Inner spiral petals */}
      {Array.from({ length: innerPetals }).map((_, i) => {
        const a = (i * Math.PI * 2) / innerPetals + 0.4;
        return (
          <mesh
            key={`i-${i}`}
            position={[Math.cos(a) * 0.075, 0.19, Math.sin(a) * 0.075]}
            rotation={[0.2, -a, 0.15]}
            castShadow
          >
            <sphereGeometry args={[0.08, 14, 12]} />
            <meshPhysicalMaterial color="#FBD2DE" roughness={0.16} clearcoat={0.85} />
          </mesh>
        );
      })}
      {/* Center bud */}
      <mesh position={[0, 0.22, 0]} castShadow>
        <sphereGeometry args={[0.06, 14, 14]} />
        <meshPhysicalMaterial color="#F07B9D" roughness={0.18} clearcoat={0.85} />
      </mesh>
    </group>
  );
}

/** 2. Purple Lotus Jelly (ចាហួយផ្កាឈូក) */
export function LotusJellyMesh() {
  const petals = 8;

  return (
    <group>
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.24, 0.09, 24]} />
        <meshPhysicalMaterial color="#B5A6DE" roughness={0.2} clearcoat={0.75} />
      </mesh>
      {Array.from({ length: petals }).map((_, i) => {
        const a = (i * Math.PI * 2) / petals;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.15, 0.14, Math.sin(a) * 0.15]}
            rotation={[0.45, -a + Math.PI / 2, 0]}
            castShadow
          >
            <coneGeometry args={[0.08, 0.22, 6]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? '#9785CA' : '#EDE8F8'}
              roughness={0.18}
              clearcoat={0.82}
            />
          </mesh>
        );
      })}
      {/* Lotus seed-pod center */}
      <mesh position={[0, 0.19, 0]} castShadow>
        <cylinderGeometry args={[0.095, 0.065, 0.12, 16]} />
        <meshPhysicalMaterial color="#E6E1F5" roughness={0.22} clearcoat={0.7} />
      </mesh>
      <mesh position={[0, 0.252, 0]}>
        <circleGeometry args={[0.065, 14]} />
        <meshStandardMaterial color="#DFC957" roughness={0.4} />
      </mesh>
    </group>
  );
}

/** 3. Jackfruit Stuffed with Pandan Sticky Rice (បាយដំណើបខ្នុរ) */
function JackfruitRiceMesh() {
  return (
    <group>
      {/* Golden-yellow curved jackfruit pod */}
      <mesh position={[0, 0.12, 0]} scale={[1.25, 0.88, 0.95]} castShadow receiveShadow>
        <capsuleGeometry args={[0.145, 0.14, 12, 20]} />
        <meshPhysicalMaterial color="#F2C636" roughness={0.28} clearcoat={0.45} />
      </mesh>
      {/* Emerald pandan sticky rice tucked inside the split top */}
      <mesh position={[0, 0.19, 0]} scale={[1.05, 0.72, 0.65]} castShadow>
        <capsuleGeometry args={[0.11, 0.14, 10, 16]} />
        <meshPhysicalMaterial color="#46964B" roughness={0.35} clearcoat={0.35} />
      </mesh>
      {/* Golden Foi Thong strands draped on top */}
      {[-0.07, 0, 0.07].map((x, idx) => (
        <mesh key={idx} position={[x, 0.27, 0]} rotation={[0.3, idx * 0.6, 0.4]}>
          <torusGeometry args={[0.055, 0.012, 8, 16]} />
          <meshStandardMaterial color="#F3A616" roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

/** 4. Golden Foi Thong Leaf Cup (នំសរសៃមាស) */
function FoiThongMesh() {
  return (
    <group>
      {/* Round banana-leaf cup */}
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.23, 0.18, 0.18, 20]} />
        <meshStandardMaterial color="#2C6534" roughness={0.62} />
      </mesh>
      {/* Golden spun egg-yolk nest */}
      {[
        [0, 0.18, 0, 0.2, 0],
        [0.04, 0.21, 0.03, -0.3, 0.8],
        [-0.04, 0.21, -0.03, 0.4, -0.6],
        [0, 0.24, 0, 0.1, 1.2],
      ].map(([x, y, z, rx, ry], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[rx, ry, 0]} castShadow>
          <torusGeometry args={[0.11 - i * 0.012, 0.032, 10, 22]} />
          <meshPhysicalMaterial color="#F3A514" roughness={0.28} clearcoat={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/** 5. Golden Thong Yod Leaf Cup (នំផ្លែមាស) */
function ThongYodMesh() {
  const drops: [number, number, number][] = [
    [-0.08, 0.19, 0.06],
    [0.08, 0.19, 0.06],
    [0, 0.19, -0.08],
    [0, 0.26, 0],
  ];

  return (
    <group>
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.23, 0.18, 0.18, 20]} />
        <meshStandardMaterial color="#2C6534" roughness={0.62} />
      </mesh>
      {drops.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh castShadow>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshPhysicalMaterial color="#EE9C12" roughness={0.18} clearcoat={0.8} />
          </mesh>
          <mesh position={[0, 0.075, 0]}>
            <coneGeometry args={[0.048, 0.065, 12]} />
            <meshPhysicalMaterial color="#F2AA1B" roughness={0.18} clearcoat={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** 6. Tako Coconut Cream Leaf Cup (នំតាគោខ្ទិះដូង) */
function TakoCupMesh() {
  return (
    <group>
      {/* Square folded pandan-leaf boat */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.2, 0.34]} />
        <meshStandardMaterial color="#25572D" roughness={0.6} />
      </mesh>
      {/* Silky white coconut cream topping */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.28, 0.1, 0.28]} />
        <meshPhysicalMaterial
          color="#FCF9F2"
          roughness={0.14}
          clearcoat={0.85}
          clearcoatRoughness={0.1}
        />
      </mesh>
      {/* Golden sweet-corn dot garnish */}
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.038, 12, 12]} />
        <meshStandardMaterial color="#F0BC2E" roughness={0.35} />
      </mesh>
    </group>
  );
}

/** 7. Pandan & Coconut Squares Crowned with Tiny Pink Blossom (នំស្រទាប់ផ្កា) */
function PandanFlowerSquareMesh() {
  const miniPetals = 5;
  return (
    <group>
      {/* Layered emerald pandan square */}
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.12, 0.34]} />
        <meshPhysicalMaterial color="#348241" roughness={0.22} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.145, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.055, 0.34]} />
        <meshPhysicalMaterial color="#58A85D" roughness={0.2} clearcoat={0.65} />
      </mesh>

      {/* Iconic 5-petal white & pink blossom on top */}
      <group position={[0, 0.185, 0]}>
        {Array.from({ length: miniPetals }).map((_, i) => {
          const a = (i * Math.PI * 2) / miniPetals;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.075, 0, Math.sin(a) * 0.075]} castShadow>
              <sphereGeometry args={[0.046, 12, 10]} />
              <meshPhysicalMaterial color="#FFFDF9" roughness={0.22} clearcoat={0.5} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.015, 0]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshPhysicalMaterial color="#F27BA0" roughness={0.2} clearcoat={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/** 7b. Golden Mango / Palm Sugar Blossom Square (នំមាសផ្កា) */
function MangoFlowerSquareMesh() {
  const miniPetals = 5;
  return (
    <group>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.16, 0.34]} />
        <meshPhysicalMaterial color="#E5A222" roughness={0.26} clearcoat={0.55} />
      </mesh>
      <group position={[0, 0.175, 0]}>
        {Array.from({ length: miniPetals }).map((_, i) => {
          const a = (i * Math.PI * 2) / miniPetals;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.075, 0, Math.sin(a) * 0.075]} castShadow>
              <sphereGeometry args={[0.046, 12, 10]} />
              <meshPhysicalMaterial color="#FFFDF9" roughness={0.22} clearcoat={0.5} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.015, 0]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshPhysicalMaterial color="#F27BA0" roughness={0.2} clearcoat={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/** 7c. Black Sesame Blossom Square (នំល្ងខ្មៅផ្កា) */
function SesameFlowerSquareMesh() {
  const miniPetals = 5;
  const seeds: [number, number, number][] = [
    [-0.12, 0.162, -0.11],
    [0.11, 0.162, -0.12],
    [-0.12, 0.162, 0.12],
    [0.12, 0.162, 0.11],
    [0.0, 0.162, -0.13],
    [-0.13, 0.162, 0.0],
    [0.13, 0.162, 0.0],
    [0.0, 0.162, 0.13],
  ];

  return (
    <group>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.16, 0.34]} />
        <meshPhysicalMaterial color="#212224" roughness={0.42} clearcoat={0.35} />
      </mesh>
      {/* Toasted white sesame specks */}
      {seeds.map((pos, i) => (
        <mesh key={i} position={pos} rotation={[0, i * 0.8, 0]}>
          <capsuleGeometry args={[0.008, 0.018, 4, 6]} />
          <meshStandardMaterial color="#F7F1E2" roughness={0.7} />
        </mesh>
      ))}
      <group position={[0, 0.175, 0]}>
        {Array.from({ length: miniPetals }).map((_, i) => {
          const a = (i * Math.PI * 2) / miniPetals;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.075, 0, Math.sin(a) * 0.075]} castShadow>
              <sphereGeometry args={[0.046, 12, 10]} />
              <meshPhysicalMaterial color="#FFFDF9" roughness={0.22} clearcoat={0.5} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.015, 0]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshPhysicalMaterial color="#F27BA0" roughness={0.2} clearcoat={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/** 8. Coconut Rice Balls in Banana-Leaf Cup (នំផ្លែអាយស្លឹកចេក) */
function PlaeAiCupMesh() {
  const flakes = useMemo(() => {
    const arr: { pos: [number, number, number]; rot: [number, number, number] }[] = [];
    for (let i = 0; i < 16; i++) {
      const a = (i * 2.39996) % (Math.PI * 2);
      const r = 0.04 + (i % 4) * 0.036;
      arr.push({
        pos: [Math.cos(a) * r, 0.24 + (i % 3) * 0.025, Math.sin(a) * r],
        rot: [a, i * 0.4, 0.3],
      });
    }
    return arr;
  }, []);

  return (
    <group>
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.23, 0.18, 0.18, 20]} />
        <meshStandardMaterial color="#2C6534" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.18, 0]} castShadow>
        <sphereGeometry args={[0.145, 20, 20]} />
        <meshPhysicalMaterial color="#73B36C" roughness={0.35} clearcoat={0.3} />
      </mesh>
      {flakes.map((f, idx) => (
        <mesh key={idx} position={f.pos} rotation={f.rot}>
          <boxGeometry args={[0.085, 0.012, 0.016]} />
          <meshStandardMaterial color="#FFFDF8" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function ProceduralDessert({ id }: { id: DessertId }) {
  switch (id) {
    case 'jelly-rose':
      return <JellyRoseMesh />;
    case 'lotus-jelly':
      return <LotusJellyMesh />;
    case 'jackfruit-rice':
      return <JackfruitRiceMesh />;
    case 'foi-thong':
      return <FoiThongMesh />;
    case 'thong-yod':
      return <ThongYodMesh />;
    case 'tako-cup':
      return <TakoCupMesh />;
    case 'pandan-flower':
      return <PandanFlowerSquareMesh />;
    case 'mango-flower':
      return <MangoFlowerSquareMesh />;
    case 'sesame-flower':
      return <SesameFlowerSquareMesh />;
    case 'plae-ai-cup':
      return <PlaeAiCupMesh />;
  }
}

interface Dessert3DProps {
  id: DessertId;
  rotationY?: number;
}

export const Dessert3D: React.FC<Dessert3DProps> = ({ id, rotationY = 0 }) => {
  const groupRef = useRef<THREE.Group>(null);
  const scaleRef = useRef(0.01);
  const item = DESSERT_MAP[id];

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    scaleRef.current = THREE.MathUtils.lerp(
      scaleRef.current,
      1,
      Math.min(1, delta * 11)
    );
    groupRef.current.scale.setScalar(scaleRef.current);
  });

  return (
    <group ref={groupRef} rotation={[0, rotationY, 0]}>
      {item.modelUrl ? (
        <Suspense fallback={<ProceduralDessert id={id} />}>
          <GlbModel url={item.modelUrl} />
        </Suspense>
      ) : (
        <ProceduralDessert id={id} />
      )}
    </group>
  );
};
