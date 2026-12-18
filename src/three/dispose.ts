import * as THREE from 'three';

function disposeMaterial(mat: THREE.Material): void {
  const textureKeys = [
    'map',
    'alphaMap',
    'aoMap',
    'bumpMap',
    'displacementMap',
    'emissiveMap',
    'envMap',
    'lightMap',
    'metalnessMap',
    'normalMap',
    'roughnessMap',
  ] as const;

  const record = mat as unknown as Record<string, unknown>;
  for (const key of textureKeys) {
    const tex = record[key];
    if (tex instanceof THREE.Texture) {
      tex.dispose();
    }
  }
  mat.dispose();
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      if (Array.isArray(obj.material)) {
        for (const mat of obj.material) {
          disposeMaterial(mat);
        }
      } else if (obj.material) {
        disposeMaterial(obj.material);
      }
    }
  });
}
