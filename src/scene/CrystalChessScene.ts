import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createCrystalStudioEnvironment } from './studioEnv';
import {
  createCrystalMaterials,
  createCrystalPieceMesh,
  CrystalMaterials,
  PieceColor,
  PieceType,
} from './pieceGeometries';

export interface BoardPiece {
  square: string;
  type: PieceType;
  color: PieceColor;
}

export interface BoardVisualState {
  pieces: BoardPiece[];
  capturedByWhite: PieceType[];
  capturedByBlack: PieceType[];
  selectedSquare: string | null;
  legalTargets: { square: string; isCapture: boolean }[];
  lastMove: { from: string; to: string } | null;
  checkSquare: string | null;
  highlightSquares: { square: string; tone: 'gold' | 'threat' | 'goal' }[];
  hintArrow: { from: string; to: string } | null;
  focusSquare?: string | null;
  showCoordinates: boolean;
}

export type CameraPreset = 'play' | 'closeup' | 'top' | 'cinema';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'];

/**
 * FIDE-accurate coordinate mapping (White at bottom, Black at top):
 * a1 = (file 0, rank 0) => DARK square
 * h1 = (file 7, rank 0) => LIGHT square ("White on Right")
 */
export function squareToWorld(square: string): THREE.Vector3 {
  const file = FILES.indexOf(square[0]);
  const rank = RANKS.indexOf(square[1]);
  const x = file - 3.5;
  const z = 3.5 - rank;
  return new THREE.Vector3(x, 0, z);
}

export function isLightSquare(file: number, rank: number): boolean {
  return (file + rank) % 2 === 1;
}

function createCoordinateTexture(label: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 128);
  ctx.font = '600 58px "Inter", -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(54, 44, 32, 0.76)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 64, 66);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface ActiveMoveAnim {
  mesh: THREE.Group;
  start: THREE.Vector3;
  end: THREE.Vector3;
  isKnight: boolean;
  startTime: number;
  duration: number;
}

export class CrystalChessScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private materials: CrystalMaterials;

  private squareMeshes = new Map<string, THREE.Mesh>();
  private pieceMeshes = new Map<string, { mesh: THREE.Group; key: string }>();
  private capturedGroup = new THREE.Group();
  private lastCapturedSig = '';
  private coordGroup = new THREE.Group();
  private overlayGroup = new THREE.Group();
  private arrowGroup = new THREE.Group();

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private hoveredSquare: string | null = null;
  private hoverRing: THREE.Mesh;

  private activeAnims: ActiveMoveAnim[] = [];
  private cameraTargetPos: THREE.Vector3 | null = null;
  private cameraTargetLook: THREE.Vector3 | null = null;
  private cinemaOrbit = false;
  private pulseMeshes: THREE.Mesh[] = [];
  private reducedMotion = false;

  private rafId = 0;
  private clock = new THREE.Clock();
  private resizeObserver: ResizeObserver;
  private onSquareClick: (square: string) => void;
  private pointerDownPos = { x: 0, y: 0 };
  private lastHintArrow: { from: string; to: string } | null = null;
  private legalTargetSet = new Set<string>();

  constructor(container: HTMLElement, onSquareClick: (square: string) => void) {
    this.container = container;
    this.onSquareClick = onSquareClick;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(container.clientWidth || 900, container.clientHeight || 700);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0a09);
    this.scene.fog = new THREE.FogExp2(0x0c0a09, 0.022);

    const envMap = createCrystalStudioEnvironment(this.renderer);
    this.scene.environment = envMap;

    // Camera (automatically pulls back slightly on narrow mobile screens so the full 8x8 board fits cleanly)
    const aspect = (container.clientWidth || 900) / (container.clientHeight || 700);
    const mobileScale = aspect < 1.05 ? Math.min(1.42, 1.08 / Math.max(aspect, 0.7)) : 1.0;
    this.camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 100);
    this.camera.position.set(0, 13.1 * mobileScale, 13.1 * mobileScale);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.11;
    this.controls.minPolarAngle = 0.12;
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 26.0;
    this.controls.target.set(0, 0.05, 0.3);
    this.controls.enablePan = false;

    this.materials = createCrystalMaterials();

    this.setupLights();
    this.buildLuxuryTableAndBoard();

    this.scene.add(this.capturedGroup);
    this.scene.add(this.coordGroup);
    this.scene.add(this.overlayGroup);
    this.scene.add(this.arrowGroup);

    // Subtle champagne hover frame
    const hoverGeo = new THREE.RingGeometry(0.44, 0.485, 4);
    hoverGeo.rotateZ(Math.PI / 4);
    hoverGeo.rotateX(-Math.PI / 2);
    this.hoverRing = new THREE.Mesh(
      hoverGeo,
      new THREE.MeshBasicMaterial({
        color: 0xe6cb94,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    );
    this.hoverRing.position.y = 0.015;
    this.hoverRing.visible = false;
    this.scene.add(this.hoverRing);

    // Events
    this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.addEventListener('pointerleave', this.handlePointerLeave);
    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.addEventListener('pointerup', this.handlePointerUp);
    this.controls.addEventListener('start', () => {
      // User took manual camera control; cancel auto-lerp
      this.cameraTargetPos = null;
      this.cameraTargetLook = null;
    });

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    // Expose square-to-screen projection helper for automated demo recording
    (window as unknown as Record<string, unknown>).__crystalBoard = {
      getSquareScreenPos: (sq: string, height = 0.0) => {
        const rect = this.renderer.domElement.getBoundingClientRect();
        const world = squareToWorld(sq);
        world.y = height;
        world.project(this.camera);
        return {
          x: rect.left + ((world.x + 1) / 2) * rect.width,
          y: rect.top + ((-world.y + 1) / 2) * rect.height,
        };
      },
      getHintArrow: () => this.lastHintArrow,
    };

    this.animate();
  }

  private setupLights() {
    const ambient = new THREE.HemisphereLight(0xfff4e5, 0x1b1512, 0.72);
    this.scene.add(ambient);

    // Warm gallery key light casting soft shadows
    const keyLight = new THREE.DirectionalLight(0xfff2dd, 2.15);
    keyLight.position.set(-6.5, 13.5, 7.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 32;
    keyLight.shadow.camera.left = -8.5;
    keyLight.shadow.camera.right = 8.5;
    keyLight.shadow.camera.top = 7.5;
    keyLight.shadow.camera.bottom = -7.5;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 3.2;
    this.scene.add(keyLight);

    // Crisp silver-cool rim light from behind (makes smoked black crystal edges pop!)
    const rimLight = new THREE.DirectionalLight(0xdbe8ff, 1.55);
    rimLight.position.set(7.5, 8.5, -9.0);
    this.scene.add(rimLight);

    // Warm champagne accent spotlight along the glass board bevel
    const goldAccent = new THREE.PointLight(0xffcf8b, 1.8, 24, 1.6);
    goldAccent.position.set(-5.8, 3.2, -5.2);
    this.scene.add(goldAccent);
  }

  private buildLuxuryTableAndBoard() {
    // Matte obsidian studio surface
    const table = new THREE.Mesh(
      new THREE.CylinderGeometry(24, 24, 0.2, 64),
      new THREE.MeshStandardMaterial({
        color: 0x0f0d0c,
        roughness: 0.72,
        metalness: 0.12,
      })
    );
    table.position.y = -0.45;
    table.receiveShadow = true;
    this.scene.add(table);

    // Baccarat heavy beveled optical crystal plinth under the 8x8 field
    const plinthShape = new THREE.Shape();
    const half = 4.52;
    const corner = 0.22;
    plinthShape.moveTo(-half + corner, -half);
    plinthShape.lineTo(half - corner, -half);
    plinthShape.quadraticCurveTo(half, -half, half, -half + corner);
    plinthShape.lineTo(half, half - corner);
    plinthShape.quadraticCurveTo(half, half, half - corner, half);
    plinthShape.lineTo(-half + corner, half);
    plinthShape.quadraticCurveTo(-half, half, -half, half - corner);
    plinthShape.lineTo(-half, -half + corner);
    plinthShape.quadraticCurveTo(-half, -half, -half + corner, -half);

    const plinthGeo = new THREE.ExtrudeGeometry(plinthShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.055,
      bevelSegments: 4,
    });
    plinthGeo.rotateX(Math.PI / 2);

    const crystalFrameMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xf6efe4),
      roughness: 0.06,
      metalness: 0.05,
      transmission: 0.76,
      thickness: 0.9,
      ior: 1.56,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.9,
    });

    const crystalPlinth = new THREE.Mesh(plinthGeo, crystalFrameMat);
    crystalPlinth.position.y = -0.085;
    crystalPlinth.receiveShadow = true;
    this.scene.add(crystalPlinth);

    // Smoked obsidian inner base slab beneath the 64 tiles
    const subPlate = new THREE.Mesh(
      new THREE.BoxGeometry(8.16, 0.08, 8.16),
      new THREE.MeshStandardMaterial({
        color: 0x0c0b0a,
        roughness: 0.3,
        metalness: 0.45,
      })
    );
    subPlate.position.y = -0.065;
    this.scene.add(subPlate);

    // Thin champagne gold inlaid frame border around the 8x8 squares
    const goldFrameMat = new THREE.MeshStandardMaterial({
      color: 0xdcc088,
      roughness: 0.22,
      metalness: 0.88,
      envMapIntensity: 1.7,
    });
    const borderThickness = 0.036;
    const borderSpan = 8.08;
    const bars: [number, number, number, number][] = [
      [borderSpan, borderThickness, 0, -4.028],
      [borderSpan, borderThickness, 0, 4.028],
      [borderThickness, borderSpan, -4.028, 0],
      [borderThickness, borderSpan, 4.028, 0],
    ];
    for (const [w, d, x, z] of bars) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), goldFrameMat);
      bar.position.set(x, 0.002, z);
      this.scene.add(bar);
    }

    // 64 Satin Crystal Squares (FIDE-accurate: a1 DARK, h1 LIGHT!)
    // Positioned cleanly ABOVE the beveled optical crystal plinth so obsidian squares stay deep and rich
    const lightSquareMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xe6ddd0),
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.55,
      clearcoatRoughness: 0.16,
      envMapIntensity: 0.95,
    });

    const darkSquareMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x121111),
      roughness: 0.18,
      metalness: 0.12,
      clearcoat: 0.92,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.25,
    });

    const tileGeo = new THREE.BoxGeometry(0.986, 0.044, 0.986);

    for (let file = 0; file < 8; file++) {
      for (let rank = 0; rank < 8; rank++) {
        const sqName = `${FILES[file]}${RANKS[rank]}`;
        const light = isLightSquare(file, rank);
        const mesh = new THREE.Mesh(tileGeo, light ? lightSquareMat : darkSquareMat);
        const pos = squareToWorld(sqName);
        mesh.position.set(pos.x, -0.022, pos.z);
        mesh.receiveShadow = true;
        mesh.userData.square = sqName;
        this.scene.add(mesh);
        this.squareMeshes.set(sqName, mesh);
      }
    }

    // Engraved champagne file & rank labels along the beveled glass border
    const labelGeo = new THREE.PlaneGeometry(0.32, 0.32);
    for (let i = 0; i < 8; i++) {
      // Bottom files a-h
      const fMat = new THREE.MeshBasicMaterial({
        map: createCoordinateTexture(FILES[i]),
        transparent: true,
        depthWrite: false,
      });
      const fMesh = new THREE.Mesh(labelGeo, fMat);
      fMesh.rotation.x = -Math.PI / 2;
      fMesh.position.set(i - 3.5, -0.022, 4.28);
      this.coordGroup.add(fMesh);

      // Left ranks 1-8
      const rMat = new THREE.MeshBasicMaterial({
        map: createCoordinateTexture(RANKS[i]),
        transparent: true,
        depthWrite: false,
      });
      const rMesh = new THREE.Mesh(labelGeo, rMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.position.set(-4.28, -0.022, 3.5 - i);
      this.coordGroup.add(rMesh);
    }

    // Two Baccarat beveled crystal side trays for captured trophy pieces
    this.buildCapturedTray(-5.58, crystalFrameMat, goldFrameMat);
    this.buildCapturedTray(5.58, crystalFrameMat, goldFrameMat);
  }

  private buildCapturedTray(
    centerX: number,
    crystalMat: THREE.Material,
    goldMat: THREE.Material
  ) {
    const trayW = 1.38;
    const trayD = 7.6;
    const hw = trayW / 2;
    const hd = trayD / 2;
    const r = 0.16;

    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hd);
    shape.lineTo(hw - r, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
    shape.lineTo(hw, hd - r);
    shape.quadraticCurveTo(hw, hd, hw - r, hd);
    shape.lineTo(-hw + r, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
    shape.lineTo(-hw, -hd + r);
    shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 3,
    });
    geo.rotateX(Math.PI / 2);

    const plinth = new THREE.Mesh(geo, crystalMat);
    plinth.position.set(centerX, -0.17, 0);
    plinth.receiveShadow = true;
    this.scene.add(plinth);

    // Satin obsidian inner velvet-glass bed
    const bed = new THREE.Mesh(
      new THREE.BoxGeometry(trayW - 0.18, 0.032, trayD - 0.22),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0x131110),
        roughness: 0.34,
        metalness: 0.08,
        clearcoat: 0.65,
        clearcoatRoughness: 0.18,
      })
    );
    bed.position.set(centerX, -0.135, 0);
    bed.receiveShadow = true;
    this.scene.add(bed);

    // Champagne gold inlaid trim border around each trophy tray
    const bw = trayW - 0.15;
    const bd = trayD - 0.19;
    const t = 0.024;
    const trims: [number, number, number, number][] = [
      [bw + t, t, centerX, -bd / 2],
      [bw + t, t, centerX, bd / 2],
      [t, bd + t, centerX - bw / 2, 0],
      [t, bd + t, centerX + bw / 2, 0],
    ];
    for (const [w, d, x, z] of trims) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.022, d), goldMat);
      bar.position.set(x, -0.118, z);
      this.scene.add(bar);
    }
  }

  public syncState(state: BoardVisualState) {
    this.coordGroup.visible = state.showCoordinates;
    this.lastHintArrow = state.hintArrow;
    this.legalTargetSet = new Set(state.legalTargets.map((t) => t.square));
    this.syncPieces(state.pieces, state.lastMove);
    this.syncCapturedTrays(state.capturedByWhite, state.capturedByBlack);
    this.syncOverlays(state);

    if (state.focusSquare) {
      const target = squareToWorld(state.focusSquare);
      this.cameraTargetLook = new THREE.Vector3(target.x * 0.65, 0.45, target.z * 0.65);
      this.cameraTargetPos = new THREE.Vector3(
        target.x * 0.65 + 1.8,
        4.2,
        target.z * 0.65 + 4.4
      );
      this.cinemaOrbit = false;
    }
  }

  private syncPieces(pieces: BoardPiece[], lastMove: { from: string; to: string } | null) {
    const nextMap = new Map<string, BoardPiece>();
    for (const p of pieces) {
      nextMap.set(p.square, p);
    }

    // Detect single piece move for silky 3D glide animation
    let movedEntry: { mesh: THREE.Group; key: string; from: string; to: string; isKnight: boolean } | null = null;
    if (lastMove && this.pieceMeshes.has(lastMove.from)) {
      const movingPiece = nextMap.get(lastMove.to);
      const oldEntry = this.pieceMeshes.get(lastMove.from)!;
      if (movingPiece && oldEntry.key === `${movingPiece.color}_${movingPiece.type}`) {
        movedEntry = {
          mesh: oldEntry.mesh,
          key: oldEntry.key,
          from: lastMove.from,
          to: lastMove.to,
          isKnight: movingPiece.type === 'n',
        };
      }
    }

    const updatedMeshes = new Map<string, { mesh: THREE.Group; key: string }>();

    if (movedEntry) {
      // Remove any captured piece that used to sit on movedEntry.to
      const captured = this.pieceMeshes.get(movedEntry.to);
      if (captured) {
        this.scene.remove(captured.mesh);
        this.pieceMeshes.delete(movedEntry.to);
      }
      this.pieceMeshes.delete(movedEntry.from);
      movedEntry.mesh.userData.square = movedEntry.to;
      updatedMeshes.set(movedEntry.to, { mesh: movedEntry.mesh, key: movedEntry.key });

      const startPos = movedEntry.mesh.position.clone();
      const endPos = squareToWorld(movedEntry.to);
      if (this.reducedMotion) {
        movedEntry.mesh.position.copy(endPos);
      } else {
        this.activeAnims = this.activeAnims.filter((a) => a.mesh !== movedEntry!.mesh);
        this.activeAnims.push({
          mesh: movedEntry.mesh,
          start: startPos,
          end: endPos,
          isKnight: movedEntry.isKnight,
          startTime: performance.now(),
          duration: movedEntry.isKnight ? 420 : 310,
        });
      }
    }

    // Reuse unchanged pieces in place; build new ones where needed
    for (const [sq, p] of nextMap.entries()) {
      if (updatedMeshes.has(sq)) continue;
      const key = `${p.color}_${p.type}`;
      const existing = this.pieceMeshes.get(sq);
      if (existing && existing.key === key) {
        existing.mesh.position.copy(squareToWorld(sq));
        updatedMeshes.set(sq, existing);
        this.pieceMeshes.delete(sq);
      } else {
        const mesh = createCrystalPieceMesh(p.type, p.color, this.materials);
        mesh.position.copy(squareToWorld(sq));
        mesh.userData.square = sq;
        this.scene.add(mesh);
        updatedMeshes.set(sq, { mesh, key });
      }
    }

    // Remove remaining stale pieces
    for (const [, stale] of this.pieceMeshes.entries()) {
      this.scene.remove(stale.mesh);
    }

    this.pieceMeshes = updatedMeshes;
  }

  private syncCapturedTrays(capturedByWhite: PieceType[], capturedByBlack: PieceType[]) {
    const sig = `${capturedByWhite.join(',')}|${capturedByBlack.join(',')}`;
    if (sig === this.lastCapturedSig) return;
    this.lastCapturedSig = sig;

    while (this.capturedGroup.children.length > 0) {
      this.capturedGroup.remove(this.capturedGroup.children[0]);
    }

    const placeTray = (
      types: PieceType[],
      pieceColor: PieceColor,
      centerX: number,
      isLeftTray: boolean
    ) => {
      types.forEach((type, idx) => {
        const col = idx % 2; // Inner column first (closest to the board for clear visibility!)
        const row = Math.floor(idx / 2); // up to 8 rows
        const innerOffset = isLeftTray ? 0.28 : -0.28;
        const x = centerX + (col === 0 ? innerOffset : -innerOffset);
        const z = isLeftTray ? 2.55 - row * 0.84 : -2.55 + row * 0.84;
        const mesh = createCrystalPieceMesh(type, pieceColor, this.materials);
        mesh.scale.setScalar(0.74);
        mesh.position.set(x, -0.118, z);
        this.capturedGroup.add(mesh);
      });
    };

    // Left tray: Black pieces captured by White
    placeTray(capturedByWhite, 'b', -5.58, true);
    // Right tray: White pieces captured by Black
    placeTray(capturedByBlack, 'w', 5.58, false);
  }

  private clearGroup(group: THREE.Group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }
  }

  private addSquareFill(square: string, color: number, opacity: number, y = 0.008) {
    const pos = squareToWorld(square);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, y, pos.z);
    this.overlayGroup.add(mesh);
    return mesh;
  }

  private addSquareBorder(square: string, color: number, opacity = 0.92, pulse = false) {
    const pos = squareToWorld(square);
    const geo = new THREE.RingGeometry(0.425, 0.485, 4);
    geo.rotateZ(Math.PI / 4);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
      })
    );
    mesh.position.set(pos.x, 0.016, pos.z);
    this.overlayGroup.add(mesh);
    if (pulse) this.pulseMeshes.push(mesh);
  }

  private syncOverlays(state: BoardVisualState) {
    this.clearGroup(this.overlayGroup);
    this.clearGroup(this.arrowGroup);
    this.pulseMeshes = [];

    // Last move subtle golden veil
    if (state.lastMove) {
      this.addSquareFill(state.lastMove.from, 0xd8b97e, 0.22, 0.006);
      this.addSquareFill(state.lastMove.to, 0xd8b97e, 0.30, 0.006);
    }

    // Lesson / Coach highlights
    for (const hl of state.highlightSquares) {
      const color =
        hl.tone === 'threat' ? 0xd96b6b : hl.tone === 'goal' ? 0x7fd4a8 : 0xe5c687;
      this.addSquareFill(hl.square, color, 0.22, 0.009);
      this.addSquareBorder(hl.square, color, 0.92, true);
    }

    // King in check — luminous rose-crimson halo
    if (state.checkSquare) {
      this.addSquareFill(state.checkSquare, 0xe05252, 0.38, 0.011);
      this.addSquareBorder(state.checkSquare, 0xff7070, 0.95, true);
    }

    // Selected square — iconic fine champagne gold outline
    if (state.selectedSquare) {
      this.addSquareFill(state.selectedSquare, 0xe4c686, 0.24, 0.012);
      this.addSquareBorder(state.selectedSquare, 0xf2d9a0, 0.98, false);
    }

    // Legal move targets
    for (const target of state.legalTargets) {
      const pos = squareToWorld(target.square);
      if (target.isCapture) {
        // Capture ring around enemy piece
        const ringGeo = new THREE.RingGeometry(0.35, 0.43, 36);
        ringGeo.rotateX(-Math.PI / 2);
        const ring = new THREE.Mesh(
          ringGeo,
          new THREE.MeshBasicMaterial({
            color: 0xe68b67,
            transparent: true,
            opacity: 0.9,
            depthWrite: false,
          })
        );
        ring.position.set(pos.x, 0.018, pos.z);
        this.overlayGroup.add(ring);
        this.pulseMeshes.push(ring);
      } else {
        // Delicate champagne circle cue for quiet move
        const dotRing = new THREE.Mesh(
          new THREE.RingGeometry(0.11, 0.165, 32),
          new THREE.MeshBasicMaterial({
            color: 0xe5c98e,
            transparent: true,
            opacity: 0.82,
            depthWrite: false,
          })
        );
        dotRing.rotation.x = -Math.PI / 2;
        dotRing.position.set(pos.x, 0.018, pos.z);
        this.overlayGroup.add(dotRing);
      }
    }

    // 3D Curved Golden Hint Arc Arrow
    if (state.hintArrow) {
      this.buildHintArc(state.hintArrow.from, state.hintArrow.to);
    }
  }

  private buildHintArc(from: string, to: string) {
    const start = squareToWorld(from);
    const end = squareToWorld(to);
    start.y = 0.28;
    end.y = 0.28;

    const mid = start.clone().lerp(end, 0.5);
    const dist = start.distanceTo(end);
    mid.y = Math.min(2.1, 0.65 + dist * 0.28);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.042, 12, false);
    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0xf0d290,
      emissive: 0x9b7939,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.7,
      transparent: true,
      opacity: 0.92,
    });
    const tube = new THREE.Mesh(tubeGeo, arrowMat);
    this.arrowGroup.add(tube);

    // Arrowhead cone pointing along final tangent
    const tangent = curve.getTangent(0.98).normalize();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.28, 16), arrowMat);
    cone.position.copy(end);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    this.arrowGroup.add(cone);
  }

  public setCameraPreset(preset: CameraPreset) {
    this.cinemaOrbit = preset === 'cinema';
    const aspect = this.camera.aspect || 1.25;
    const mobileScale = aspect < 1.05 ? Math.min(1.42, 1.08 / Math.max(aspect, 0.7)) : 1.0;
    if (preset === 'play') {
      this.cameraTargetPos = new THREE.Vector3(0, 13.1 * mobileScale, 13.1 * mobileScale);
      this.cameraTargetLook = new THREE.Vector3(0, 0.05, 0.3);
    } else if (preset === 'closeup') {
      this.cameraTargetPos = new THREE.Vector3(6.4 * mobileScale, 4.1 * mobileScale, 7.4 * mobileScale);
      this.cameraTargetLook = new THREE.Vector3(0, 0.4, 0.0);
    } else if (preset === 'top') {
      this.cameraTargetPos = new THREE.Vector3(0, 17.6 * mobileScale, 1.5);
      this.cameraTargetLook = new THREE.Vector3(0, 0, 0.1);
    } else if (preset === 'cinema') {
      this.cameraTargetPos = null;
      this.cameraTargetLook = new THREE.Vector3(0, 0.3, 0);
    }
  }

  private getHitSquare(event: PointerEvent): string | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const tileTargets = Array.from(this.squareMeshes.values());
    const tileHits = this.raycaster.intersectObjects(tileTargets, false);
    const hitTileSquare =
      tileHits.length > 0 ? (tileHits[0].object.userData.square as string) : null;

    // Prioritize exact board square when it is a legal target OR contains a piece directly
    // under the cursor, so tall front pieces (like the King on e1) never hijack clicks on e2!
    if (
      hitTileSquare &&
      (this.legalTargetSet.has(hitTileSquare) || this.pieceMeshes.has(hitTileSquare))
    ) {
      return hitTileSquare;
    }

    // Otherwise check piece hits first so tapping tall crystal pieces to select feels effortless
    const pieceTargets = Array.from(this.pieceMeshes.values()).map((e) => e.mesh);
    const pieceHits = this.raycaster.intersectObjects(pieceTargets, true);
    if (pieceHits.length > 0) {
      let obj: THREE.Object3D | null = pieceHits[0].object;
      while (obj) {
        if (obj.userData?.square) return obj.userData.square as string;
        obj = obj.parent;
      }
    }

    return hitTileSquare;
  }

  private handlePointerMove = (e: PointerEvent) => {
    const sq = this.getHitSquare(e);
    this.hoveredSquare = sq;
    if (sq) {
      const pos = squareToWorld(sq);
      this.hoverRing.position.set(pos.x, 0.015, pos.z);
      this.hoverRing.visible = true;
      this.renderer.domElement.style.cursor = 'pointer';
    } else {
      this.hoverRing.visible = false;
      this.renderer.domElement.style.cursor = 'grab';
    }
  };

  private handlePointerLeave = () => {
    this.hoveredSquare = null;
    this.hoverRing.visible = false;
  };

  private handlePointerDown = (e: PointerEvent) => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private handlePointerUp = (e: PointerEvent) => {
    const dx = e.clientX - this.pointerDownPos.x;
    const dy = e.clientY - this.pointerDownPos.y;
    // Ignore drag-orbits; fire click only on deliberate tap/click
    if (Math.hypot(dx, dy) > 6) return;
    const sq = this.getHitSquare(e);
    if (sq) {
      this.onSquareClick(sq);
    }
  };

  private handleResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (!width || !height) return;
    const prevAspect = this.camera.aspect;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    // Re-fit play framing automatically when crossing desktop <-> mobile aspect ratios
    if ((prevAspect >= 1.05 && this.camera.aspect < 1.05) || (prevAspect < 1.05 && this.camera.aspect >= 1.05)) {
      this.setCameraPreset('play');
    }
  }

  private animate = () => {
    this.rafId = requestAnimationFrame(this.animate);
    const now = performance.now();
    const dt = Math.min(this.clock.getDelta(), 0.05);

    // Piece move glide & arc lift
    if (this.activeAnims.length > 0) {
      const remaining: ActiveMoveAnim[] = [];
      for (const anim of this.activeAnims) {
        const t = Math.min(1, (now - anim.startTime) / anim.duration);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        anim.mesh.position.lerpVectors(anim.start, anim.end, eased);
        const arcHeight = anim.isKnight ? 1.15 : 0.24;
        anim.mesh.position.y = Math.sin(eased * Math.PI) * arcHeight;
        if (t < 1) {
          remaining.push(anim);
        } else {
          anim.mesh.position.copy(anim.end);
        }
      }
      this.activeAnims = remaining;
    }

    // Cinema showcase slow orbit
    if (this.cinemaOrbit && !this.reducedMotion) {
      const radius = 8.4;
      const angle = now * 0.00024;
      const targetPos = new THREE.Vector3(
        Math.sin(angle) * radius,
        4.3 + Math.sin(angle * 0.7) * 0.65,
        Math.cos(angle) * radius
      );
      this.camera.position.lerp(targetPos, 0.04);
      this.controls.target.lerp(new THREE.Vector3(0, 0.35, 0), 0.05);
    } else if (this.cameraTargetPos && this.cameraTargetLook) {
      const alpha = this.reducedMotion ? 1 : Math.min(1, dt * 6.5);
      this.camera.position.lerp(this.cameraTargetPos, alpha);
      this.controls.target.lerp(this.cameraTargetLook, alpha);
      if (this.camera.position.distanceTo(this.cameraTargetPos) < 0.04) {
        this.cameraTargetPos = null;
        this.cameraTargetLook = null;
      }
    }

    // Subtle breathing glow on threat/goal rings
    if (this.pulseMeshes.length > 0 && !this.reducedMotion) {
      const pulse = 0.65 + 0.35 * Math.sin(now * 0.0045);
      for (const m of this.pulseMeshes) {
        (m.material as THREE.MeshBasicMaterial).opacity = 0.55 + pulse * 0.4;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    this.renderer.domElement.removeEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.removeEventListener('pointerleave', this.handlePointerLeave);
    this.renderer.domElement.removeEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this.handlePointerUp);
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
