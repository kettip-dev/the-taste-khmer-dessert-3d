import React, { useMemo } from 'react';
import * as THREE from 'three';
import { ContainerSizeId, ContainerTypeId } from '../../types';
import { sampleHeartPoint } from '../../data/catalog';

interface Container3DProps {
  containerId: ContainerTypeId;
  sizeId: ContainerSizeId;
}

/** Wide, overlapping folded triangular banana-leaf crown blade */
function LeafCrownSpike({
  position,
  rotationY,
  tilt = 0.28,
  scale = 1,
}: {
  position: [number, number, number];
  rotationY: number;
  tilt?: number;
  scale?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh
        position={[0, 0.25, 0]}
        rotation={[-tilt, 0, 0]}
        scale={[1.45, 1, 0.34]}
        castShadow
        receiveShadow
      >
        <coneGeometry args={[0.2, 0.56, 4]} />
        <meshPhysicalMaterial
          color="#1C4924"
          roughness={0.42}
          clearcoat={0.28}
        />
      </mesh>
      <mesh
        position={[0, 0.22, 0.018]}
        rotation={[-tilt, 0, 0]}
        scale={[1.1, 0.84, 0.26]}
      >
        <coneGeometry args={[0.16, 0.44, 4]} />
        <meshStandardMaterial color="#2C6534" roughness={0.45} />
      </mesh>
    </group>
  );
}

/** 1. Round Ceremonial Banana-Leaf Crown Platter (Sample Image 1) */
function RoundCrownPlatter({ sizeId }: { sizeId: ContainerSizeId }) {
  const radius = sizeId === 'small' ? 1.82 : sizeId === 'medium' ? 2.1 : 2.42;
  const leafCount = sizeId === 'small' ? 38 : sizeId === 'medium' ? 44 : 52;
  const flowerCount = 12;

  return (
    <group>
      {/* Blush pink ceremonial side band */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius * 0.94, 0.22, 64]} />
        <meshStandardMaterial color="#DFB3BC" roughness={0.55} />
      </mesh>

      {/* Gold metallic lace trim top & bottom */}
      <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.995, 0.022, 10, 64]} />
        <meshStandardMaterial color="#D8B052" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.94, 0.018, 10, 64]} />
        <meshStandardMaterial color="#D8B052" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Fresh emerald banana leaf inner floor (sits cleanly on top of blush base) */}
      <mesh position={[0, 0.215, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 0.96, radius * 0.96, 0.028, 64]} />
        <meshPhysicalMaterial
          color="#2B6235"
          roughness={0.42}
          clearcoat={0.25}
        />
      </mesh>

      {/* Crown of folded triangular banana-leaf spikes */}
      {Array.from({ length: leafCount }).map((_, i) => {
        const angle = (i * Math.PI * 2) / leafCount;
        const x = Math.cos(angle) * (radius * 0.96);
        const z = Math.sin(angle) * (radius * 0.96);
        return (
          <LeafCrownSpike
            key={i}
            position={[x, 0.16, z]}
            rotationY={-angle + Math.PI / 2}
          />
        );
      })}

      {/* Small pastel floral accents along the pink outer rim */}
      {Array.from({ length: flowerCount }).map((_, i) => {
        const angle = (i * Math.PI * 2) / flowerCount;
        const x = Math.cos(angle) * (radius * 0.99);
        const z = Math.sin(angle) * (radius * 0.99);
        return (
          <group key={i} position={[x, 0.1, z]} rotation={[0, -angle + Math.PI / 2, 0]}>
            <mesh>
              <cylinderGeometry args={[0.075, 0.075, 0.025, 6]} />
              <meshStandardMaterial color="#F7DCE4" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.018, 0]}>
              <sphereGeometry args={[0.028, 10, 10]} />
              <meshStandardMaterial color="#E5A83E" roughness={0.4} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** 2. Heart-Shaped Banana-Leaf Gift Platter (Sample Image 2) */
function HeartCrownPlatter({ sizeId }: { sizeId: ContainerSizeId }) {
  const scaleX = sizeId === 'small' ? 2.0 : sizeId === 'medium' ? 2.3 : 2.62;
  const scaleZ = sizeId === 'small' ? 1.95 : sizeId === 'medium' ? 2.25 : 2.55;
  const leafCount = sizeId === 'small' ? 40 : sizeId === 'medium' ? 48 : 56;

  const { outerGeo, innerGeo, leafPoints } = useMemo(() => {
    const samples = 72;
    const outerShape = new THREE.Shape();
    const innerShape = new THREE.Shape();

    for (let i = 0; i <= samples; i++) {
      const t = (i / samples) * Math.PI * 2;
      const [ox, oz] = sampleHeartPoint(t, scaleX, scaleZ);
      const [ix, iz] = sampleHeartPoint(t, scaleX * 0.94, scaleZ * 0.94);
      // Shape lives in XY; we rotateX(Math.PI / 2) so Y maps to +Z
      if (i === 0) {
        outerShape.moveTo(ox, oz);
        innerShape.moveTo(ix, iz);
      } else {
        outerShape.lineTo(ox, oz);
        innerShape.lineTo(ix, iz);
      }
    }

    const outer = new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    outer.rotateX(Math.PI / 2);
    outer.translate(0, 0.22, 0);

    const inner = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.025,
      bevelEnabled: false,
    });
    inner.rotateX(Math.PI / 2);
    inner.translate(0, 0.245, 0);

    const leaves: { pos: [number, number, number]; rotY: number }[] = [];
    for (let i = 0; i < leafCount; i++) {
      const t = (i / leafCount) * Math.PI * 2;
      const [x, z] = sampleHeartPoint(t, scaleX * 0.97, scaleZ * 0.97);
      const [nx, nz] = sampleHeartPoint(t + 0.04, scaleX * 0.97, scaleZ * 0.97);
      const tangentAngle = Math.atan2(nz - z, nx - x);
      leaves.push({
        pos: [x, 0.18, z],
        rotY: -tangentAngle,
      });
    }

    return { outerGeo: outer, innerGeo: inner, leafPoints: leaves };
  }, [scaleX, scaleZ, leafCount]);

  // Front tip coordinate for golden satin bow
  const [tipX, tipZ] = sampleHeartPoint(Math.PI, scaleX * 1.03, scaleZ * 1.03);

  return (
    <group>
      {/* Cream & gold heart box base */}
      <mesh geometry={outerGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#E9D8BE" roughness={0.48} />
      </mesh>
      {/* Banana leaf liner floor */}
      <mesh geometry={innerGeo} receiveShadow>
        <meshPhysicalMaterial color="#2A6134" roughness={0.44} clearcoat={0.22} />
      </mesh>
      {/* Crown of folded banana leaves tracing the heart silhouette */}
      {leafPoints.map((lp, idx) => (
        <LeafCrownSpike
          key={idx}
          position={lp.pos}
          rotationY={lp.rotY}
          tilt={0.2}
          scale={0.95}
        />
      ))}

      {/* Golden satin ribbon bow at the heart tip */}
      <group position={[tipX + 0.22, 0.14, tipZ - 0.12]} rotation={[0, -0.5, 0]}>
        <mesh position={[-0.14, 0, 0]} rotation={[0, 0, 0.3]} castShadow>
          <torusGeometry args={[0.12, 0.038, 10, 20]} />
          <meshStandardMaterial color="#D6B05B" metalness={0.45} roughness={0.35} />
        </mesh>
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, -0.3]} castShadow>
          <torusGeometry args={[0.12, 0.038, 10, 20]} />
          <meshStandardMaterial color="#D6B05B" metalness={0.45} roughness={0.35} />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color="#C89F45" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/** 3. Royal Gold Gift Box */
function LuxuryGiftBox({ sizeId }: { sizeId: ContainerSizeId }) {
  const width = 3.55;
  const depth = sizeId === 'small' ? 2.05 : sizeId === 'medium' ? 2.8 : 3.55;
  const wallH = 0.34;
  const wallT = 0.11;

  return (
    <group>
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.18, depth]} />
        <meshStandardMaterial color="#16392B" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.192, 0]} receiveShadow>
        <boxGeometry args={[width - wallT * 2, 0.012, depth - wallT * 2]} />
        <meshStandardMaterial color="#1D4A38" roughness={0.88} />
      </mesh>

      {/* Four outer walls */}
      <mesh position={[0, wallH / 2 + 0.04, -depth / 2 + wallT / 2]} castShadow receiveShadow>
        <boxGeometry args={[width, wallH, wallT]} />
        <meshStandardMaterial color="#143326" roughness={0.55} />
      </mesh>
      <mesh position={[0, wallH / 2 + 0.04, depth / 2 - wallT / 2]} castShadow receiveShadow>
        <boxGeometry args={[width, wallH, wallT]} />
        <meshStandardMaterial color="#143326" roughness={0.55} />
      </mesh>
      <mesh position={[-width / 2 + wallT / 2, wallH / 2 + 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallT, wallH, depth - wallT * 2]} />
        <meshStandardMaterial color="#143326" roughness={0.55} />
      </mesh>
      <mesh position={[width / 2 - wallT / 2, wallH / 2 + 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallT, wallH, depth - wallT * 2]} />
        <meshStandardMaterial color="#143326" roughness={0.55} />
      </mesh>

      {/* Gold metallic top trim frame */}
      <mesh position={[0, wallH + 0.045, -depth / 2 + wallT / 2]}>
        <boxGeometry args={[width + 0.02, 0.025, wallT + 0.015]} />
        <meshStandardMaterial color="#D4AF5A" metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh position={[0, wallH + 0.045, depth / 2 - wallT / 2]}>
        <boxGeometry args={[width + 0.02, 0.025, wallT + 0.015]} />
        <meshStandardMaterial color="#D4AF5A" metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh position={[-width / 2 + wallT / 2, wallH + 0.045, 0]}>
        <boxGeometry args={[wallT + 0.015, 0.025, depth]} />
        <meshStandardMaterial color="#D4AF5A" metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh position={[width / 2 - wallT / 2, wallH + 0.045, 0]}>
        <boxGeometry args={[wallT + 0.015, 0.025, depth]} />
        <meshStandardMaterial color="#D4AF5A" metalness={0.88} roughness={0.22} />
      </mesh>
    </group>
  );
}

export const Container3D: React.FC<Container3DProps> = ({
  containerId,
  sizeId,
}) => {
  switch (containerId) {
    case 'round-crown':
      return <RoundCrownPlatter sizeId={sizeId} />;
    case 'heart-crown':
      return <HeartCrownPlatter sizeId={sizeId} />;
    case 'luxury-box':
      return <LuxuryGiftBox sizeId={sizeId} />;
  }
};
