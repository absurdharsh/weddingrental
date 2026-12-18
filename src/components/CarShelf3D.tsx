import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { CarItem } from '../data/fleet';
import { disposeObject3D } from '../three/dispose';
import { createGoldFloorAuraTexture } from '../three/goldAura';
import { OrbitRingsOverlay } from '../three/OrbitRingsOverlay';
import { createSpecPlateTexture } from '../three/specPlateTexture';

export interface CarShelf3DProps {
  items: CarItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onSelectCar: (car: CarItem) => void;
  isFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  className?: string;
}

interface CarNode {
  index: number;
  group: THREE.Group;
  carMesh: THREE.Mesh;
  plateMesh: THREE.Mesh;
  auraMesh: THREE.Mesh;
  auraMat: THREE.MeshBasicMaterial;
}

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

export const CarShelf3D: React.FC<CarShelf3DProps> = ({
  items,
  activeIndex,
  onIndexChange,
  onSelectCar,
  isFlipped: controlledFlipped,
  onFlipChange,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const [internalFlipped, setInternalFlipped] = useState(false);
  const isFlipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped;

  const [isHoveringCenter, setIsHoveringCenter] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [fallbackErrorSlug, setFallbackErrorSlug] = useState<string | null>(null);

  // Refs to keep latest props/callbacks inside Three.js RAF & event listeners
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const isFlippedRef = useRef(isFlipped);
  isFlippedRef.current = isFlipped;

  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  const onSelectCarRef = useRef(onSelectCar);
  onSelectCarRef.current = onSelectCar;

  const onFlipChangeRef = useRef(onFlipChange);
  onFlipChangeRef.current = onFlipChange;

  const toggleFlip = () => {
    const next = !isFlippedRef.current;
    if (controlledFlipped === undefined) {
      setInternalFlipped(next);
    }
    onFlipChangeRef.current?.(next);
  };

  // Reset internal flip when active car changes
  useEffect(() => {
    if (controlledFlipped === undefined) {
      setInternalFlipped(false);
    }
  }, [activeIndex, items, controlledFlipped]);

  useEffect(() => {
    const container = containerRef.current;
    const host = canvasHostRef.current;
    if (!container || !host || items.length === 0) return;

    setWebglReady(false);
    setWebglFailed(false);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      const gl = renderer.getContext();
      if (!gl || gl.isContextLost()) {
        renderer.dispose();
        setWebglFailed(true);
        setWebglReady(false);
        return;
      }
    } catch {
      setWebglFailed(true);
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    host.appendChild(renderer.domElement);

    let hasSignaledReady = false;
    const loadedIndices = new Set<number>();

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      hasSignaledReady = false;
      setWebglFailed(true);
      setWebglReady(false);
    };

    const handleContextRestored = () => {
      hasSignaledReady = false;
      setWebglFailed(false);
    };

    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);

    const scene = new THREE.Scene();

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(36, width / Math.max(height, 1), 0.1, 100);

    const getResponsiveLayout = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      if (aspect < 0.72) {
        return { camZ: 9.2, spacing: 2.55, baseWidth: 2.05, maxHeight: 1.45 };
      }
      if (aspect < 1.08) {
        return { camZ: 7.4, spacing: 3.15, baseWidth: 2.75, maxHeight: 1.85 };
      }
      return { camZ: 6.15, spacing: 3.7, baseWidth: 3.4, maxHeight: 2.2 };
    };

    let layout = getResponsiveLayout(width, height);
    camera.position.set(0, 0.06, layout.camZ);
    renderer.setSize(width, height, false);

    // Warm studio lighting for metallic gold spec plate on back face
    const ambientLight = new THREE.AmbientLight(0xfff5e4, 0.95);
    const keyLight = new THREE.DirectionalLight(0xebd27b, 1.5);
    keyLight.position.set(3.5, 4.5, 5.5);
    const rimLight = new THREE.DirectionalLight(0x751830, 0.75);
    rimLight.position.set(-4, -2, 3);
    scene.add(ambientLight, keyLight, rimLight);

    const textureLoader = new THREE.TextureLoader();
    const sharedAuraTexture = createGoldFloorAuraTexture();
    const sharedPlaneGeo = new THREE.PlaneGeometry(1, 1);
    const sharedAuraGeo = new THREE.PlaneGeometry(3.35, 1.5);
    const sharedPlateGeo = new THREE.PlaneGeometry(2.75, 1.72);

    const carNodes: CarNode[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    let isDisposed = false;

    items.forEach((car, index) => {
      const group = new THREE.Group();

      // Car PNG front plane
      const carMat = new THREE.MeshBasicMaterial({
        transparent: true,
        alphaTest: 0.015,
        toneMapped: false,
        side: THREE.FrontSide,
        depthWrite: true,
      });
      const carMesh = new THREE.Mesh(sharedPlaneGeo, carMat);
      carMesh.visible = false;
      carMesh.userData.carIndex = index;
      group.add(carMesh);
      hitMeshes.push(carMesh);

      textureLoader.load(
        car.carPng,
        (tex) => {
          if (isDisposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.needsUpdate = true;

          carMat.map = tex;
          carMat.needsUpdate = true;

          const img = tex.image as { naturalWidth?: number; naturalHeight?: number; width?: number; height?: number } | undefined;
          const iw = img?.naturalWidth || img?.width || 1600;
          const ih = img?.naturalHeight || img?.height || 900;
          const imgAspect = iw / Math.max(ih, 1);

          let w = layout.baseWidth;
          let h = w / imgAspect;
          if (h > layout.maxHeight) {
            h = layout.maxHeight;
            w = h * imgAspect;
          }
          carMesh.scale.set(w, h, 1);
          carMesh.userData.imgAspect = imgAspect;
          carMesh.visible = true;
          loadedIndices.add(index);
        },
        undefined,
        () => {
          if (isDisposed) return;
          // Graceful fallback if an asset fails to load
          carMesh.scale.set(layout.baseWidth, layout.baseWidth * 0.52, 1);
          carMesh.visible = true;
          loadedIndices.add(index);
        }
      );

      // Back face: Wine Red & Gold Metallic Royal Spec Plate
      const plateTex = createSpecPlateTexture(car);
      const plateMat = new THREE.MeshStandardMaterial({
        map: plateTex,
        transparent: true,
        alphaTest: 0.05,
        metalness: 0.32,
        roughness: 0.42,
        side: THREE.FrontSide,
      });
      const plateMesh = new THREE.Mesh(sharedPlateGeo, plateMat);
      plateMesh.rotation.y = Math.PI;
      plateMesh.position.z = -0.025;
      plateMesh.userData.carIndex = index;
      group.add(plateMesh);
      hitMeshes.push(plateMesh);

      // Warm gold & wine floor reflection / aura beneath car
      const auraMat = new THREE.MeshBasicMaterial({
        map: sharedAuraTexture,
        transparent: true,
        opacity: index === activeIndexRef.current ? 0.85 : 0.25,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const auraMesh = new THREE.Mesh(sharedAuraGeo, auraMat);
      auraMesh.rotation.x = -Math.PI / 2;
      auraMesh.position.set(0, -0.96, 0);
      group.add(auraMesh);

      // Initial placement
      const initOffset = index - activeIndexRef.current;
      group.position.set(initOffset * layout.spacing, 0.06, index === activeIndexRef.current ? 0.42 : -Math.abs(initOffset) * 1.1);
      scene.add(group);

      carNodes.push({ index, group, carMesh, plateMesh, auraMesh, auraMat });
    });

    // Interaction state
    let virtualIndex = activeIndexRef.current;
    let pointerNdcX = 0;
    let pointerNdcY = 0;
    let isPointerInside = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartVirtual = 0;
    let maxDragDelta = 0;
    let lastWheelStepTime = 0;
    let wheelAccum = 0;
    let hoverCenterState = false;

    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();

    const updateHoverState = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      pointerVec.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerVec.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdcX = pointerVec.x;
      pointerNdcY = pointerVec.y;
      isPointerInside = true;

      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitCenter = hits.some(
        (h) => h.object.userData.carIndex === activeIndexRef.current
      );

      if (hitCenter !== hoverCenterState) {
        hoverCenterState = hitCenter;
        setIsHoveringCenter(hitCenter);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDragging = true;
      setIsDraggingUI(true);
      dragStartX = e.clientX;
      dragStartVirtual = virtualIndex;
      maxDragDelta = 0;
      container.setPointerCapture(e.pointerId);
      updateHoverState(e.clientX, e.clientY);
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateHoverState(e.clientX, e.clientY);
      if (!isDragging) return;

      const dx = e.clientX - dragStartX;
      maxDragDelta = Math.max(maxDragDelta, Math.abs(dx));
      const pixelsPerCar = Math.max(220, (host.clientWidth || 1000) * 0.28);
      const nextVirtual = dragStartVirtual - dx / pixelsPerCar;
      virtualIndex = clamp(nextVirtual, -0.35, itemsRef.current.length - 1 + 0.35);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      setIsDraggingUI(false);
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }

      if (maxDragDelta >= 8) {
        const snapped = clamp(Math.round(virtualIndex), 0, itemsRef.current.length - 1);
        if (snapped !== activeIndexRef.current) {
          onIndexChangeRef.current(snapped);
        }
        return;
      }

      // Treat as a click -> raycast to select center or focus neighbor
      const rect = renderer.domElement.getBoundingClientRect();
      pointerVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);

      if (hits.length > 0) {
        const clickedIndex = hits[0].object.userData.carIndex as number;
        if (clickedIndex === activeIndexRef.current) {
          const car = itemsRef.current[clickedIndex];
          if (car) onSelectCarRef.current(car);
        } else {
          onIndexChangeRef.current(clickedIndex);
        }
      }
    };

    const handlePointerLeave = () => {
      isPointerInside = false;
      if (hoverCenterState) {
        hoverCenterState = false;
        setIsHoveringCenter(false);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = performance.now();
      const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      wheelAccum += primaryDelta;

      if (now - lastWheelStepTime < 260) return;

      if (Math.abs(wheelAccum) >= 22) {
        const dir = wheelAccum > 0 ? 1 : -1;
        const next = clamp(activeIndexRef.current + dir, 0, itemsRef.current.length - 1);
        wheelAccum = 0;
        lastWheelStepTime = now;
        if (next !== activeIndexRef.current) {
          onIndexChangeRef.current(next);
        }
      }
    };

    container.addEventListener('pointerdown', handlePointerDown);
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerup', handlePointerUp);
    container.addEventListener('pointercancel', handlePointerUp);
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('wheel', handleWheel, { passive: false });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;

      layout = getResponsiveLayout(w, h);
      camera.aspect = w / h;
      camera.position.z = layout.camZ;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      // Rescale loaded car meshes smoothly to match responsive layout
      for (const node of carNodes) {
        const imgAspect = node.carMesh.userData.imgAspect as number | undefined;
        if (imgAspect) {
          let mw = layout.baseWidth;
          let mh = mw / imgAspect;
          if (mh > layout.maxHeight) {
            mh = layout.maxHeight;
            mw = mh * imgAspect;
          }
          node.carMesh.scale.set(mw, mh, 1);
        }
      }
    });
    resizeObserver.observe(host);

    // Animation loop
    let rafId = 0;
    let lastTime = performance.now();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now * 0.001;
      const smoothFactor = 1 - Math.exp(-8.5 * dt);

      if (!isDragging) {
        virtualIndex += (activeIndexRef.current - virtualIndex) * smoothFactor;
      }

      const tiltX = isPointerInside && !prefersReducedMotion ? -pointerNdcY * 0.09 : 0;
      const tiltY = isPointerInside && !prefersReducedMotion ? pointerNdcX * 0.14 : 0;

      for (const node of carNodes) {
        const offset = node.index - virtualIndex;
        const absOffset = Math.abs(offset);
        const isCenter = node.index === activeIndexRef.current;

        const targetX = offset * layout.spacing;
        const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.2 + node.index * 1.4) * 0.024;
        const targetY = (isCenter ? 0.06 : -0.03) + floatY;
        const targetZ = isCenter ? 0.42 : -absOffset * 1.15;
        const targetScale = Math.max(0.66, 1.0 - absOffset * 0.16);

        const flipAngle = isCenter && isFlippedRef.current ? Math.PI : 0;
        const baseYaw = isCenter ? -0.055 : -offset * 0.16;
        const targetRotY = baseYaw + flipAngle + (isCenter ? tiltY : 0);
        const targetRotX = isCenter ? tiltX : 0;

        node.group.position.x += (targetX - node.group.position.x) * smoothFactor;
        node.group.position.y += (targetY - node.group.position.y) * smoothFactor;
        node.group.position.z += (targetZ - node.group.position.z) * smoothFactor;

        const nextScale = node.group.scale.x + (targetScale - node.group.scale.x) * smoothFactor;
        node.group.scale.setScalar(nextScale);

        node.group.rotation.y += (targetRotY - node.group.rotation.y) * smoothFactor;
        node.group.rotation.x += (targetRotX - node.group.rotation.x) * smoothFactor;

        const targetAuraOpacity = isCenter ? (isFlippedRef.current ? 0.25 : 0.86) : 0.22;
        node.auraMat.opacity += (targetAuraOpacity - node.auraMat.opacity) * smoothFactor;
      }

      try {
        renderer.render(scene, camera);
        if (!hasSignaledReady && loadedIndices.has(activeIndexRef.current)) {
          hasSignaledReady = true;
          setWebglReady(true);
        }
      } catch {
        isDisposed = true;
        cancelAnimationFrame(rafId);
        setWebglFailed(true);
        setWebglReady(false);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost, false);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored, false);
      container.removeEventListener('pointerdown', handlePointerDown);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('pointercancel', handlePointerUp);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('wheel', handleWheel);

      disposeObject3D(scene);
      sharedAuraTexture.dispose();
      sharedPlaneGeo.dispose();
      sharedAuraGeo.dispose();
      sharedPlateGeo.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [items]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (items.length === 0) return;

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        onIndexChange(Math.min(items.length - 1, activeIndex + 1));
        break;
      case 'ArrowLeft':
        e.preventDefault();
        onIndexChange(Math.max(0, activeIndex - 1));
        break;
      case 'Home':
        e.preventDefault();
        onIndexChange(0);
        break;
      case 'End':
        e.preventDefault();
        onIndexChange(items.length - 1);
        break;
      case ' ':
      case 'Spacebar':
        e.preventDefault();
        toggleFlip();
        break;
      case 'Enter': {
        e.preventDefault();
        const car = items[activeIndex];
        if (car) onSelectCar(car);
        break;
      }
      default:
        break;
    }
  };

  const activeCar = items[activeIndex];
  const showFallback = webglFailed || !webglReady;
  const fallbackSrc = activeCar
    ? fallbackErrorSlug === activeCar.slug
      ? activeCar.showcaseImg
      : activeCar.carPng || activeCar.showcaseImg
    : '';

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label={
        activeCar
          ? `3D car shelf. Currently centered: ${activeCar.name}. Press Enter to view details or Space to flip spec plate.`
          : '3D car shelf'
      }
      aria-keyshortcuts="ArrowLeft ArrowRight Home End Enter Space"
      onKeyDown={handleKeyDown}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: '100lvh',
        outline: 'none',
        touchAction: 'pan-y',
        cursor: webglFailed
          ? 'pointer'
          : isDraggingUI
          ? 'grabbing'
          : isHoveringCenter
          ? 'pointer'
          : 'grab',
        userSelect: 'none',
      }}
    >
      {/* Static 2D Fallback Stage behind the WebGL canvas (fades out once WebGL first frame renders, reappears if WebGL fails or context is lost) */}
      {activeCar && fallbackSrc && (
        <div
          data-testid="car-shelf-2d-fallback"
          aria-hidden={!showFallback}
          onClick={() => {
            if (webglFailed) onSelectCar(activeCar);
          }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 2em',
            opacity: showFallback ? 1 : 0,
            transition: 'opacity 0.35s ease',
            pointerEvents: webglFailed ? 'auto' : 'none',
          }}
        >
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 'min(76vw, 52em)',
              maxHeight: '54vh',
            }}
          >
            {/* Warm gold floor aura echoing the 3D stage */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '-8%',
                transform: 'translateX(-50%)',
                width: '82%',
                height: '38%',
                borderRadius: '50%',
                background:
                  'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.32) 0%, rgba(117, 24, 48, 0.22) 45%, transparent 72%)',
                filter: 'blur(8px)',
                pointerEvents: 'none',
              }}
            />
            <img
              src={fallbackSrc}
              alt={activeCar.name}
              draggable={false}
              onError={() => {
                if (
                  activeCar.showcaseImg &&
                  fallbackErrorSlug !== activeCar.slug &&
                  fallbackSrc !== activeCar.showcaseImg
                ) {
                  setFallbackErrorSlug(activeCar.slug);
                }
              }}
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                maxHeight: '48vh',
                objectFit: 'contain',
                display: 'block',
                filter: 'drop-shadow(0 24px 36px rgba(0, 0, 0, 0.5))',
              }}
            />
          </div>
        </div>
      )}

      <div
        ref={canvasHostRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          width: '100%',
          height: '100%',
          opacity: webglFailed ? 0 : 1,
          transition: 'opacity 0.25s ease',
          pointerEvents: webglFailed ? 'none' : 'auto',
        }}
      />
      <OrbitRingsOverlay visible={!webglFailed && isHoveringCenter && !isDraggingUI} isFlipped={isFlipped} />
    </div>
  );
};
