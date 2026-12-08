import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  CameraPreset,
  CenterpieceId,
  ContainerSizeId,
  ContainerTypeId,
  DessertId,
  PlacedItem,
} from '../../types';
import { clampToPlatter, getSurfaceY } from '../../data/catalog';
import { Container3D } from './ContainerModels';
import { Centerpiece3D } from './CenterpieceModels';
import { Dessert3D } from './DessertModels';

interface PlatterCanvasProps {
  containerId: ContainerTypeId;
  sizeId: ContainerSizeId;
  centerpieceId: CenterpieceId;
  greetingText: string;
  items: PlacedItem[];
  itemScale: number;
  selectedUid: string | null;
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  autoRotate: boolean;
  onSelectItem: (uid: string | null) => void;
  onMoveItem: (uid: string, position: [number, number, number]) => void;
  onDropNewDessert: (
    dessertId: DessertId,
    position: [number, number, number]
  ) => void;
  onCanvasReady: (getSnapshot: () => string | null) => void;
}

const CAMERA_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  isometric: [0.2, 4.1, 4.3],
  top: [0.01, 6.2, 0.35],
  front: [0.0, 2.2, 5.4],
};

function CameraRig({
  preset,
  trigger,
  autoRotate,
  controlsEnabled,
  controlsRef,
}: {
  preset: CameraPreset;
  trigger: number;
  autoRotate: boolean;
  controlsEnabled: boolean;
  controlsRef: React.RefObject<OrbitControlsImpl>;
}) {
  const { camera } = useThree();
  const animatingRef = useRef(false);
  const targetPosRef = useRef(new THREE.Vector3(...CAMERA_POSITIONS.isometric));

  useEffect(() => {
    targetPosRef.current.set(...CAMERA_POSITIONS[preset]);
    animatingRef.current = true;
  }, [preset, trigger]);

  useFrame((_, delta) => {
    if (!animatingRef.current) return;
    camera.position.lerp(targetPosRef.current, Math.min(1, delta * 5.5));
    if (controlsRef.current) {
      controlsRef.current.target.lerp(
        new THREE.Vector3(0, 0.15, 0),
        Math.min(1, delta * 5.5)
      );
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(targetPosRef.current) < 0.04) {
      animatingRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={controlsEnabled}
      enablePan={false}
      minDistance={2.6}
      maxDistance={9.5}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI / 2 - 0.08}
      autoRotate={autoRotate && controlsEnabled}
      autoRotateSpeed={0.9}
      onStart={() => {
        animatingRef.current = false;
      }}
    />
  );
}

/** Exposes snapshot capture and screen-to-platter raycasting for sidebar drag-and-drop */
function SceneBridge({
  surfaceY,
  onCanvasReady,
  onRaycasterReady,
}: {
  surfaceY: number;
  onCanvasReady: (getSnapshot: () => string | null) => void;
  onRaycasterReady: (
    projectClientPoint: (clientX: number, clientY: number) => [number, number] | null
  ) => void;
}) {
  const { gl, scene, camera } = useThree();
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 1, 0), -(surfaceY - 0.1)),
    [surfaceY]
  );

  useEffect(() => {
    onCanvasReady(() => {
      gl.render(scene, camera);
      return gl.domElement.toDataURL('image/png');
    });
  }, [gl, scene, camera, onCanvasReady]);

  useEffect(() => {
    onRaycasterReady((clientX: number, clientY: number) => {
      const rect = gl.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(plane, hit)) {
        return [hit.x, hit.z];
      }
      return null;
    });
  }, [gl, camera, raycaster, plane, onRaycasterReady]);

  return null;
}

function DraggableDessertNode({
  item,
  itemScale,
  isSelected,
  isDragging,
  onPointerDownItem,
}: {
  item: PlacedItem;
  itemScale: number;
  isSelected: boolean;
  isDragging: boolean;
  onPointerDownItem: (e: ThreeEvent<PointerEvent>, item: PlacedItem) => void;
}) {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (isDragging) {
      document.body.style.cursor = 'grabbing';
    } else if (hovered) {
      document.body.style.cursor = 'grab';
    } else {
      document.body.style.cursor = 'auto';
    }
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, isDragging]);

  const liftY = isDragging ? 0.11 : 0;

  return (
    <group position={[item.position[0], item.position[1], item.position[2]]}>
      {/* Grounded selection / drag ring */}
      {(isSelected || hovered || isDragging) && (
        <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.25, 0.32, 32]} />
          <meshBasicMaterial
            color={isDragging ? '#F0B93A' : isSelected ? '#D4AF5A' : '#EED184'}
            transparent
            opacity={isDragging ? 0.98 : isSelected ? 0.9 : 0.65}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Lifted dessert mesh when dragging */}
      <group
        position={[0, liftY, 0]}
        scale={itemScale}
        onPointerDown={(e) => onPointerDownItem(e, item)}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
      >
        {/* Invisible comfortable grab cylinder */}
        <mesh position={[0, 0.14, 0]} visible={false}>
          <cylinderGeometry args={[0.28, 0.28, 0.32, 16]} />
          <meshBasicMaterial />
        </mesh>

        <Dessert3D id={item.dessertId} rotationY={item.rotationY} />
      </group>
    </group>
  );
}

export const PlatterCanvas: React.FC<PlatterCanvasProps> = ({
  containerId,
  sizeId,
  centerpieceId,
  greetingText,
  items,
  itemScale,
  selectedUid,
  cameraPreset,
  cameraTrigger,
  autoRotate,
  onSelectItem,
  onMoveItem,
  onDropNewDessert,
  onCanvasReady,
}) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const projectFnRef = useRef<
    ((clientX: number, clientY: number) => [number, number] | null) | null
  >(null);

  const [draggingUid, setDraggingUid] = useState<string | null>(null);
  const [isDragOverCanvas, setIsDragOverCanvas] = useState(false);
  const dragOffsetRef = useRef<[number, number]>([0, 0]);
  const surfaceY = getSurfaceY(containerId);

  // Release drag cleanly even if pointer leaves the canvas
  useEffect(() => {
    if (!draggingUid) return;
    const handleUp = () => setDraggingUid(null);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [draggingUid]);

  const handlePointerDownItem = (
    e: ThreeEvent<PointerEvent>,
    item: PlacedItem
  ) => {
    e.stopPropagation();
    onSelectItem(item.uid);
    setDraggingUid(item.uid);
    dragOffsetRef.current = [
      item.position[0] - e.point.x,
      item.position[2] - e.point.z,
    ];
  };

  const handleDragPlaneMove = (e: ThreeEvent<PointerEvent>) => {
    if (!draggingUid) return;
    e.stopPropagation();
    const rawX = e.point.x + dragOffsetRef.current[0];
    const rawZ = e.point.z + dragOffsetRef.current[1];
    const [cx, cz] = clampToPlatter(rawX, rawZ, containerId, sizeId);
    onMoveItem(draggingUid, [cx, surfaceY, cz]);
  };

  /** Click-to-move: when an item is selected, clicking anywhere on the platter moves it there */
  const handleFloorClick = (e: ThreeEvent<MouseEvent>) => {
    if (draggingUid) return;
    if (!selectedUid) return;
    e.stopPropagation();
    const [cx, cz] = clampToPlatter(e.point.x, e.point.z, containerId, sizeId);
    onMoveItem(selectedUid, [cx, surfaceY, cz]);
  };

  /** HTML5 drag-and-drop from left sidebar directly onto the 3D platter */
  const handleDomDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (!isDragOverCanvas) setIsDragOverCanvas(true);
  };

  const handleDomDragLeave = () => {
    setIsDragOverCanvas(false);
  };

  const handleDomDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOverCanvas(false);
    const dessertId = e.dataTransfer.getData('text/dessert-id') as DessertId;
    if (!dessertId) return;
    const hit = projectFnRef.current?.(e.clientX, e.clientY);
    const [cx, cz] = hit
      ? clampToPlatter(hit[0], hit[1], containerId, sizeId)
      : [0, 1.1];
    onDropNewDessert(dessertId, [cx, surfaceY, cz]);
  };

  return (
    <div
      className={`ipad-canvas-touch relative h-full w-full transition ${
        isDragOverCanvas ? 'ring-4 ring-inset ring-[#3FA334]/60' : ''
      }`}
      onDragOver={handleDomDragOver}
      onDragLeave={handleDomDragLeave}
      onDrop={handleDomDrop}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: CAMERA_POSITIONS.isometric, fov: 38 }}
        gl={{
          preserveDrawingBuffer: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        onPointerMissed={() => {
          if (!draggingUid) onSelectItem(null);
        }}
      >
        <color attach="background" args={['#F5EFF4']} />

        {/* Soft boutique studio lighting */}
        <ambientLight intensity={0.6} color="#FFF9F0" />
        <hemisphereLight args={['#FFFDF9', '#D9C8B0', 0.65]} />
        <directionalLight
          position={[4.5, 8.2, 4.8]}
          intensity={1.55}
          color="#FFF7EA"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={1}
          shadow-camera-far={22}
          shadow-camera-left={-4}
          shadow-camera-right={4}
          shadow-camera-top={4}
          shadow-camera-bottom={-4}
          shadow-bias={-0.0004}
        />
        <directionalLight
          position={[-4.5, 4, -3.5]}
          intensity={0.55}
          color="#E5F2E8"
        />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={1.6}
            position={[0, 6, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[9, 5, 1]}
            color="#FFFBF4"
          />
          <Lightformer
            form="circle"
            intensity={1.1}
            position={[5, 3, -2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={4}
            color="#F7E3BE"
          />
          <Lightformer
            form="circle"
            intensity={0.75}
            position={[-5, 2.5, 3]}
            rotation={[0, Math.PI / 2, 0]}
            scale={4}
            color="#DCF0E3"
          />
        </Environment>

        {/* Platter + Centerpiece + Draggable Desserts */}
        <group position={[0, -0.1, 0]}>
          <Container3D containerId={containerId} sizeId={sizeId} />
          <Centerpiece3D
            centerpieceId={centerpieceId}
            containerId={containerId}
            greetingText={greetingText}
          />

          {/* Invisible click-to-move platter surface */}
          <mesh
            position={[0, surfaceY + 0.005, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={handleFloorClick}
            visible={false}
          >
            <circleGeometry args={[2.7, 36]} />
            <meshBasicMaterial />
          </mesh>

          {/* Active drag plane (captures pointer movement smoothly while dragging) */}
          {draggingUid && (
            <mesh
              position={[0, surfaceY, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              onPointerMove={handleDragPlaneMove}
              onPointerUp={(e) => {
                e.stopPropagation();
                setDraggingUid(null);
              }}
              visible={false}
            >
              <planeGeometry args={[20, 20]} />
              <meshBasicMaterial />
            </mesh>
          )}

          {items.map((item) => (
            <DraggableDessertNode
              key={item.uid}
              item={item}
              itemScale={itemScale}
              isSelected={selectedUid === item.uid}
              isDragging={draggingUid === item.uid}
              onPointerDownItem={handlePointerDownItem}
            />
          ))}
        </group>

        <ContactShadows
          position={[0, -0.11, 0]}
          opacity={0.36}
          scale={10}
          blur={2.2}
          far={3.5}
          color="#3A2D1D"
        />

        <CameraRig
          preset={cameraPreset}
          trigger={cameraTrigger}
          autoRotate={autoRotate}
          controlsEnabled={!draggingUid}
          controlsRef={controlsRef}
        />
        <SceneBridge
          surfaceY={surfaceY}
          onCanvasReady={onCanvasReady}
          onRaycasterReady={(fn) => {
            projectFnRef.current = fn;
          }}
        />
      </Canvas>
    </div>
  );
};
