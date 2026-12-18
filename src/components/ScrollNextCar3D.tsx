import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { CarItem } from '../data/fleet';
import { disposeObject3D } from '../three/dispose';
import { createGoldFloorAuraTexture } from '../three/goldAura';

export interface ScrollNextCar3DProps {
  car: CarItem;
  scrollProgress: number;
  className?: string;
  onClick?: () => void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Renders the rising next-car 3D transparent PNG inside `.scroll-next`
 * on `/car/<slug>`, rising smoothly from the bottom edge driven by `scrollProgress` (0..1).
 */
export const ScrollNextCar3D: React.FC<ScrollNextCar3DProps> = ({
  car,
  scrollProgress,
  className = '',
  onClick,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(clamp01(scrollProgress));
  progressRef.current = clamp01(scrollProgress);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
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

    const scene = new THREE.Scene();
    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(34, width / Math.max(height, 1), 0.1, 100);

    const getLayout = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      if (aspect < 0.78) {
        return { camZ: 8.6, baseWidth: 2.05, maxHeight: 1.4 };
      }
      return { camZ: 5.8, baseWidth: 3.7, maxHeight: 2.35 };
    };

    let layout = getLayout(width, height);
    camera.position.set(0, 0, layout.camZ);
    renderer.setSize(width, height, false);

    const group = new THREE.Group();
    scene.add(group);

    const planeGeo = new THREE.PlaneGeometry(1, 1);
    const carMat = new THREE.MeshBasicMaterial({
      transparent: true,
      alphaTest: 0.015,
      toneMapped: false,
      side: THREE.FrontSide,
    });
    const carMesh = new THREE.Mesh(planeGeo, carMat);
    carMesh.visible = false;
    group.add(carMesh);

    const auraTex = createGoldFloorAuraTexture();
    const auraGeo = new THREE.PlaneGeometry(3.6, 1.55);
    const auraMat = new THREE.MeshBasicMaterial({
      map: auraTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    auraMesh.rotation.x = -Math.PI / 2;
    auraMesh.position.set(0, -1.05, 0);
    group.add(auraMesh);

    let isDisposed = false;
    const loader = new THREE.TextureLoader();
    loader.load(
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
      },
      undefined,
      () => {
        carMesh.scale.set(layout.baseWidth, layout.baseWidth * 0.52, 1);
        carMesh.visible = true;
      }
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;

      layout = getLayout(w, h);
      camera.aspect = w / h;
      camera.position.z = layout.camZ;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      const imgAspect = carMesh.userData.imgAspect as number | undefined;
      if (imgAspect) {
        let mw = layout.baseWidth;
        let mh = mw / imgAspect;
        if (mh > layout.maxHeight) {
          mh = layout.maxHeight;
          mw = mh * imgAspect;
        }
        carMesh.scale.set(mw, mh, 1);
      }
    });
    resizeObserver.observe(host);

    let rafId = 0;
    let smoothedProgress = progressRef.current;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const factor = 1 - Math.exp(-9 * dt);
      smoothedProgress += (progressRef.current - smoothedProgress) * factor;

      // Rise smoothly from bottom edge (-1.85 -> -0.18) with subtle 3D perspective tilt
      const p = smoothedProgress;
      group.position.y = -1.85 + p * 1.67;
      group.position.z = -0.7 + p * 0.95;
      group.rotation.x = (1 - p) * 0.18 + 0.02;
      group.rotation.y = -0.12 + p * 0.1;

      const scale = 0.85 + p * 0.2;
      group.scale.setScalar(scale);
      auraMat.opacity = Math.max(0, (p - 0.15) * 0.9);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      disposeObject3D(scene);
      auraTex.dispose();
      planeGeo.dispose();
      auraGeo.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [car.carPng]);

  return (
    <div
      ref={hostRef}
      onClick={onClick}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        cursor: onClick ? 'pointer' : 'default',
      }}
    />
  );
};
