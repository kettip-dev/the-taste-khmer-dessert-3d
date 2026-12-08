import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { CenterpieceId, ContainerTypeId } from '../../types';
import { JellyRoseMesh, LotusJellyMesh } from './DessertModels';

interface Centerpiece3DProps {
  centerpieceId: CenterpieceId;
  containerId: ContainerTypeId;
  greetingText: string;
}

/**
 * Generates a crisp high-res canvas texture with pink Khmer/English birthday
 * or celebration lettering on a glossy white coconut agar plaque (Sample Image 1).
 */
function useGreetingTexture(text: string): THREE.CanvasTexture {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 768;
    const ctx = canvas.getContext('2d')!;

    // Glossy coconut milk white base
    const grad = ctx.createRadialGradient(512, 384, 40, 512, 384, 520);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(1, '#F5EFE7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle decorative pink/green heart dots around border
    const accents = [
      { x: 260, y: 200, color: '#45A052' },
      { x: 512, y: 155, color: '#A57AD6' },
      { x: 760, y: 200, color: '#45A052' },
      { x: 210, y: 400, color: '#F07DA0' },
      { x: 810, y: 400, color: '#F07DA0' },
      { x: 320, y: 590, color: '#45A052' },
      { x: 700, y: 590, color: '#A57AD6' },
    ];
    accents.forEach((a) => {
      ctx.fillStyle = a.color;
      ctx.beginPath();
      ctx.arc(a.x, a.y, 16, 0, Math.PI * 2);
      ctx.fill();
    });

    // Greeting text wrapped across up to 2 lines
    const clean = (text.trim() || 'រីករាយថ្ងៃខួបកំណើត').slice(0, 48);
    const words = clean.split(' ');
    const lines: string[] = [];
    if (clean.length > 16 && words.length > 1) {
      const mid = Math.ceil(words.length / 2);
      lines.push(words.slice(0, mid).join(' '));
      lines.push(words.slice(mid).join(' '));
    } else {
      lines.push(clean);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = clean.length > 22 ? 64 : 82;
    ctx.font = `700 ${fontSize}px "Kantumruy Pro", sans-serif`;

    lines.forEach((line, idx) => {
      const y = lines.length === 1 ? 370 : idx === 0 ? 315 : 435;
      // Soft rose shadow for embossed jelly piping look
      ctx.shadowColor = 'rgba(214, 72, 118, 0.35)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = '#F06A98';
      ctx.fillText(line, 512, y);

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#FFD3E1';
      ctx.strokeText(line, 512, y);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }, [text]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
}

function GreetingJellyPlaque({ greetingText }: { greetingText: string }) {
  const texture = useGreetingTexture(greetingText);

  return (
    <group position={[0, 0.17, 0]}>
      {/* Smooth glossy white coconut jelly oval body */}
      <mesh scale={[1.18, 1, 0.88]} position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.84, 0.88, 0.22, 48]} />
        <meshPhysicalMaterial
          color="#FCF9F4"
          roughness={0.14}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Top printed greeting jelly surface */}
      <mesh
        scale={[1.12, 0.84, 1]}
        position={[0, 0.224, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[0.82, 48]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Miniature sculpted jelly flower accents along the front edge */}
      <group position={[0, 0.21, 0.56]} scale={0.52}>
        <JellyRoseMesh />
      </group>
      <group position={[-0.34, 0.21, 0.48]} scale={0.44}>
        <LotusJellyMesh />
      </group>
      <group position={[0.34, 0.21, 0.48]} scale={0.44}>
        <JellyRoseMesh />
      </group>
    </group>
  );
}

/** Sculpted Pink Rose & Purple Lotus Bouquet Centerpiece (Sample Image 2) */
function FlowerBouquetCenterpiece() {
  return (
    <group position={[0, 0.17, 0.04]}>
      {/* Central Lavender Lotus */}
      <group position={[0, 0.02, 0.14]} scale={1.18}>
        <LotusJellyMesh />
      </group>
      <group position={[-0.4, 0, 0.42]} scale={0.92}>
        <LotusJellyMesh />
      </group>
      <group position={[0.38, 0, 0.42]} scale={0.92}>
        <LotusJellyMesh />
      </group>

      {/* Crown of Blush Pink Jelly Roses behind/around */}
      <group position={[0, 0.01, -0.38]} scale={1.08}>
        <JellyRoseMesh />
      </group>
      <group position={[-0.46, 0, -0.22]} scale={1.0}>
        <JellyRoseMesh />
      </group>
      <group position={[0.46, 0, -0.22]} scale={1.0}>
        <JellyRoseMesh />
      </group>
      <group position={[-0.58, 0, 0.12]} scale={0.88}>
        <JellyRoseMesh />
      </group>
      <group position={[0.58, 0, 0.12]} scale={0.88}>
        <JellyRoseMesh />
      </group>

      {/* Bright emerald pandan jelly leaves tucked between blossoms */}
      {[
        [-0.24, 0.12, -0.08, 0.4],
        [0.24, 0.12, -0.08, -0.4],
        [0, 0.12, 0.44, 0],
      ].map(([x, y, z, rot], i) => (
        <mesh
          key={i}
          position={[x, y, z]}
          rotation={[0.2, rot, 0]}
          castShadow
        >
          <boxGeometry args={[0.14, 0.03, 0.24]} />
          <meshPhysicalMaterial color="#4BB843" roughness={0.22} clearcoat={0.65} />
        </mesh>
      ))}
    </group>
  );
}

export const Centerpiece3D: React.FC<Centerpiece3DProps> = ({
  centerpieceId,
  containerId,
  greetingText,
}) => {
  // Luxury box uses a full rectangular grid, so centerpieces apply to round & heart platters
  if (centerpieceId === 'none' || containerId === 'luxury-box') {
    return null;
  }

  const liftY = containerId === 'heart-crown' ? 0.08 : 0.065;
  const shiftZ = containerId === 'heart-crown' ? 0.28 : 0;

  if (centerpieceId === 'greeting-plaque') {
    return (
      <group position={[0, liftY, shiftZ]}>
        <GreetingJellyPlaque greetingText={greetingText} />
      </group>
    );
  }

  return (
    <group position={[0, liftY, shiftZ * 0.6]}>
      <FlowerBouquetCenterpiece />
    </group>
  );
};
