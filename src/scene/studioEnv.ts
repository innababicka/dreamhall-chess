import * as THREE from 'three';

/**
 * Generates a high-contrast luxury jewellery/crystal studio PMREM environment map
 * completely offline — softboxes, warm champagne bounce, and silver rim strips
 * so both frosted white crystal and smoked obsidian glass gleam photographically.
 */
export function createCrystalStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c0a09);

  const addPanel = (
    width: number,
    height: number,
    position: [number, number, number],
    lookAt: [number, number, number],
    color: number,
    intensity: number
  ) => {
    const geo = new THREE.PlaneGeometry(width, height);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...position);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Large overhead warm ivory key softbox
  addPanel(16, 12, [0, 14, 2], [0, 0, 0], 0xfff5e6, 2.2);

  // Tall left-front champagne strip light (classic glass photography specular edge)
  addPanel(4.5, 14, [-12, 5, 7], [0, 0, 0], 0xffe4be, 3.4);

  // Crisp right-back silver rim strip (makes smoked black glass pieces shine on dark squares)
  addPanel(5.5, 13, [12, 6, -8], [0, 0, 0], 0xe8f0ff, 3.6);

  // Back center warm golden accent strip for translucent edge glow
  addPanel(14, 3.5, [0, 4.5, -13], [0, 0, 0], 0xffd7a3, 2.8);

  // Low subtle front-right fill reflector
  addPanel(8, 5, [9, 2.5, 11], [0, 0, 0], 0xf5eadc, 1.4);

  // Subtle dark warm studio floor bounce
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.MeshBasicMaterial({ color: 0x1b1612 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -4;
  envScene.add(floor);

  const renderTarget = pmremGenerator.fromScene(envScene, 0.035);
  pmremGenerator.dispose();

  return renderTarget.texture;
}
