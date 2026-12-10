import * as THREE from 'three';

export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k';
export type PieceColor = 'w' | 'b';

export interface CrystalMaterials {
  whiteBody: THREE.MeshPhysicalMaterial;
  whiteClear: THREE.MeshPhysicalMaterial;
  whiteRing: THREE.MeshStandardMaterial;
  blackBody: THREE.MeshPhysicalMaterial;
  blackClear: THREE.MeshPhysicalMaterial;
  blackRing: THREE.MeshStandardMaterial;
}

export function createCrystalMaterials(): CrystalMaterials {
  // Milky frosted Baccarat crystal (warm ivory alabaster sheen + subsurface transmission)
  const whiteBody = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xf8f3ea),
    roughness: 0.24,
    metalness: 0.02,
    transmission: 0.34,
    thickness: 1.35,
    ior: 1.52,
    attenuationColor: new THREE.Color(0xfff4e2),
    attenuationDistance: 2.4,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    sheen: 0.35,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color(0xffffff),
    envMapIntensity: 1.45,
  });

  // Optical clear cut-crystal accents (pedestals, knight mane crest, crowns, collars)
  const whiteClear = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffffff),
    roughness: 0.05,
    metalness: 0.04,
    transmission: 0.84,
    thickness: 0.9,
    ior: 1.62,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.1,
  });

  // Ultra-refined champagne silver collar ring
  const whiteRing = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xdcc7a1),
    roughness: 0.22,
    metalness: 0.82,
    envMapIntensity: 1.5,
  });

  // Smoked obsidian Baccarat black crystal — catches crisp studio highlights without disappearing
  const blackBody = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x1f1e22),
    roughness: 0.11,
    metalness: 0.16,
    transmission: 0.18,
    thickness: 1.2,
    ior: 1.58,
    attenuationColor: new THREE.Color(0x3a322d),
    attenuationDistance: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    sheen: 0.25,
    sheenColor: new THREE.Color(0xd9c7ad),
    envMapIntensity: 2.25,
  });

  // Translucent smoked quartz crystal accents
  const blackClear = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x3a3538),
    roughness: 0.04,
    metalness: 0.12,
    transmission: 0.62,
    thickness: 0.8,
    ior: 1.65,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.6,
  });

  // Smoked bronze-champagne base collar so black pieces separate effortlessly on dark squares
  const blackRing = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x8e795a),
    roughness: 0.26,
    metalness: 0.88,
    envMapIntensity: 1.7,
  });

  return { whiteBody, whiteClear, whiteRing, blackBody, blackClear, blackRing };
}

function latheFromPoints(pts: [number, number][], segments = 36): THREE.LatheGeometry {
  const vectors = pts.map(([x, y]) => new THREE.Vector2(x, y));
  const geo = new THREE.LatheGeometry(vectors, segments);
  geo.computeVertexNormals();
  return geo;
}

function addBasePedestal(
  group: THREE.Group,
  radius: number,
  clearMat: THREE.Material,
  ringMat: THREE.Material
) {
  // Lower optical clear crystal plinth (Baccarat weighted glass foot)
  const plinth = new THREE.Mesh(
    latheFromPoints(
      [
        [0.0, 0.0],
        [radius, 0.0],
        [radius, 0.075],
        [radius * 0.94, 0.12],
        [radius * 0.85, 0.145],
        [radius * 0.82, 0.17],
        [0.0, 0.17],
      ],
      40
    ),
    clearMat
  );
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Subtle luxury champagne bevel ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.84, 0.012, 12, 40),
    ringMat
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.142;
  group.add(ring);
}

function buildPawn(
  bodyMat: THREE.Material,
  clearMat: THREE.Material,
  ringMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  addBasePedestal(g, 0.30, clearMat, ringMat);

  const stem = new THREE.Mesh(
    latheFromPoints(
      [
        [0.24, 0.155],
        [0.22, 0.22],
        [0.145, 0.36],
        [0.105, 0.50],
        [0.135, 0.545],
        [0.095, 0.585],
        [0.0, 0.59],
      ],
      36
    ),
    bodyMat
  );
  stem.castShadow = true;
  stem.receiveShadow = true;
  g.add(stem);

  // Clear crystal collar disc
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.125, 0.022, 14, 32),
    clearMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.55;
  g.add(collar);

  // Iconic luminous frosted sphere head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.168, 32, 24), bodyMat);
  head.position.y = 0.725;
  head.castShadow = true;
  head.receiveShadow = true;
  g.add(head);

  return g;
}

function buildRook(
  bodyMat: THREE.Material,
  clearMat: THREE.Material,
  ringMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  addBasePedestal(g, 0.34, clearMat, ringMat);

  // Baccarat Harcourt 12-faceted architectural column
  const body = new THREE.Mesh(
    latheFromPoints(
      [
        [0.275, 0.155],
        [0.255, 0.24],
        [0.215, 0.42],
        [0.195, 0.68],
        [0.235, 0.75],
        [0.255, 0.80],
        [0.255, 0.88],
        [0.19, 0.88],
        [0.19, 0.82],
        [0.0, 0.82],
      ],
      12 // 12 flat facets for unmistakable cut-crystal geometry!
    ),
    bodyMat
  );
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Clear crystal rim band
  const crownRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.245, 0.06, 12),
    clearMat
  );
  crownRim.position.y = 0.84;
  crownRim.castShadow = true;
  g.add(crownRim);

  // 6 sculpted crenellation battlements
  const merlonCount = 6;
  for (let i = 0; i < merlonCount; i++) {
    const angle = (i / merlonCount) * Math.PI * 2;
    const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.125, 0.085), bodyMat);
    merlon.position.set(Math.cos(angle) * 0.21, 0.935, Math.sin(angle) * 0.21);
    merlon.rotation.y = -angle + Math.PI / 2;
    merlon.castShadow = true;
    merlon.receiveShadow = true;
    g.add(merlon);
  }

  return g;
}

function buildKnight(
  bodyMat: THREE.Material,
  clearMat: THREE.Material,
  ringMat: THREE.Material,
  color: PieceColor
): THREE.Group {
  const g = new THREE.Group();
  addBasePedestal(g, 0.34, clearMat, ringMat);

  // Sculpted pedestal collar
  const neckBase = new THREE.Mesh(
    latheFromPoints(
      [
        [0.275, 0.155],
        [0.25, 0.23],
        [0.20, 0.31],
        [0.0, 0.31],
      ],
      32
    ),
    bodyMat
  );
  neckBase.castShadow = true;
  g.add(neckBase);

  // Sculpted luxury horse profile (inspired by chess-in-chat-cover.jpg!)
  const horseShape = new THREE.Shape();
  horseShape.moveTo(-0.18, 0.24);
  // Chest curve
  horseShape.bezierCurveTo(-0.22, 0.38, -0.14, 0.54, -0.05, 0.64);
  // Chin & muzzle
  horseShape.bezierCurveTo(0.06, 0.66, 0.19, 0.63, 0.27, 0.68);
  horseShape.bezierCurveTo(0.32, 0.72, 0.31, 0.80, 0.25, 0.85);
  // Nose bridge up to forehead
  horseShape.bezierCurveTo(0.15, 0.92, 0.09, 0.98, 0.05, 1.07);
  // Sculpted ears
  horseShape.lineTo(0.08, 1.18);
  horseShape.lineTo(-0.01, 1.11);
  horseShape.lineTo(-0.04, 1.17);
  horseShape.lineTo(-0.09, 1.07);
  // Graceful arched back of neck
  horseShape.bezierCurveTo(-0.22, 0.97, -0.26, 0.74, -0.22, 0.48);
  horseShape.bezierCurveTo(-0.21, 0.38, -0.21, 0.30, -0.18, 0.24);

  const horseGeo = new THREE.ExtrudeGeometry(horseShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.052,
    bevelSegments: 5,
    curveSegments: 24,
  });
  horseGeo.translate(0, 0, -0.08);
  horseGeo.computeVertexNormals();

  const horseMesh = new THREE.Mesh(horseGeo, bodyMat);
  horseMesh.castShadow = true;
  horseMesh.receiveShadow = true;

  // Faceted optical clear crystal mane crest along the arched neck (signature look!)
  const maneShape = new THREE.Shape();
  maneShape.moveTo(-0.07, 1.08);
  maneShape.bezierCurveTo(-0.25, 1.02, -0.35, 0.78, -0.28, 0.44);
  maneShape.bezierCurveTo(-0.25, 0.34, -0.22, 0.28, -0.18, 0.28);
  maneShape.bezierCurveTo(-0.22, 0.48, -0.23, 0.74, -0.18, 0.94);
  maneShape.bezierCurveTo(-0.14, 1.01, -0.10, 1.05, -0.07, 1.08);

  const maneGeo = new THREE.ExtrudeGeometry(maneShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2, // crisp crystal facets!
    curveSegments: 10,
  });
  maneGeo.translate(0, 0, -0.03);
  maneGeo.computeVertexNormals();

  const maneMesh = new THREE.Mesh(maneGeo, clearMat);
  maneMesh.castShadow = true;

  const knightHead = new THREE.Group();
  knightHead.add(horseMesh);
  knightHead.add(maneMesh);

  // Sculptural 3/4 gallery turn so the horse profile & faceted crystal mane are unmistakable from Play view!
  knightHead.rotation.y = color === 'w' ? Math.PI * 0.16 : -Math.PI * 0.84;
  g.add(knightHead);

  return g;
}

function buildBishop(
  bodyMat: THREE.Material,
  clearMat: THREE.Material,
  ringMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  addBasePedestal(g, 0.33, clearMat, ringMat);

  const body = new THREE.Mesh(
    latheFromPoints(
      [
        [0.265, 0.155],
        [0.235, 0.24],
        [0.155, 0.48],
        [0.125, 0.72],
        [0.165, 0.765],
        [0.115, 0.81],
        [0.175, 0.93],
        [0.165, 1.04],
        [0.095, 1.15],
        [0.03, 1.21],
        [0.0, 1.22],
      ],
      36
    ),
    bodyMat
  );
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Clear crystal collar
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.148, 0.022, 14, 36),
    clearMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.77;
  g.add(collar);

  // Diagonal crystal slash band across the mitre (unmistakable bishop cue)
  const sash = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.038, 0.045), clearMat);
  sash.position.set(0.02, 1.03, 0);
  sash.rotation.z = -Math.PI / 4;
  g.add(sash);

  // Polished top crystal pearl finial
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.058, 24, 18), clearMat);
  finial.position.y = 1.265;
  finial.castShadow = true;
  g.add(finial);

  return g;
}

function buildQueen(
  bodyMat: THREE.Material,
  clearMat: THREE.Material,
  ringMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  addBasePedestal(g, 0.36, clearMat, ringMat);

  const body = new THREE.Mesh(
    latheFromPoints(
      [
        [0.295, 0.155],
        [0.265, 0.25],
        [0.18, 0.52],
        [0.135, 0.82],
        [0.19, 0.88],
        [0.14, 0.94],
        [0.22, 1.14],
        [0.245, 1.22],
        [0.18, 1.22],
        [0.14, 1.16],
        [0.0, 1.16],
      ],
      40
    ),
    bodyMat
  );
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Clear cut-crystal waist collar
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.175, 0.025, 14, 36),
    clearMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.88;
  g.add(collar);

  // 8-point coronet of clear crystal pearls
  const pearlCount = 8;
  for (let i = 0; i < pearlCount; i++) {
    const a = (i / pearlCount) * Math.PI * 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.09, 6), clearMat);
    spike.position.set(Math.cos(a) * 0.215, 1.255, Math.sin(a) * 0.215);
    g.add(spike);

    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12), clearMat);
    pearl.position.set(Math.cos(a) * 0.218, 1.305, Math.sin(a) * 0.218);
    pearl.castShadow = true;
    g.add(pearl);
  }

  // Central dome + crystal orb finial
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    bodyMat
  );
  dome.position.y = 1.16;
  g.add(dome);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 18), clearMat);
  orb.position.y = 1.355;
  orb.castShadow = true;
  g.add(orb);

  return g;
}

function buildKing(
  bodyMat: THREE.Material,
  clearMat: THREE.Material,
  ringMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  addBasePedestal(g, 0.375, clearMat, ringMat);

  const body = new THREE.Mesh(
    latheFromPoints(
      [
        [0.31, 0.155],
        [0.275, 0.26],
        [0.19, 0.56],
        [0.145, 0.90],
        [0.205, 0.96],
        [0.155, 1.02],
        [0.235, 1.22],
        [0.255, 1.29],
        [0.18, 1.34],
        [0.08, 1.365],
        [0.0, 1.365],
      ],
      40
    ),
    bodyMat
  );
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Faceted clear crystal collar
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.192, 0.026, 14, 36),
    clearMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.96;
  g.add(collar);

  // Faceted crown belt
  const crownBelt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.252, 0.235, 0.075, 12),
    clearMat
  );
  crownBelt.position.y = 1.255;
  g.add(crownBelt);

  // Signature tall crystal cross on top (immediately recognizable for beginners!)
  const crossGroup = new THREE.Group();
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.255, 0.056), clearMat);
  vBar.position.y = 1.485;
  vBar.castShadow = true;
  crossGroup.add(vBar);

  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.058, 0.056), clearMat);
  hBar.position.y = 1.525;
  hBar.castShadow = true;
  crossGroup.add(hBar);

  // Subtle metallic bevel accent in the cross core
  const crossCore = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.19, 0.032), ringMat);
  crossCore.position.y = 1.485;
  crossGroup.add(crossCore);

  g.add(crossGroup);
  return g;
}

export function createCrystalPieceMesh(
  type: PieceType,
  color: PieceColor,
  materials: CrystalMaterials
): THREE.Group {
  const bodyMat = color === 'w' ? materials.whiteBody : materials.blackBody;
  const clearMat = color === 'w' ? materials.whiteClear : materials.blackClear;
  const ringMat = color === 'w' ? materials.whiteRing : materials.blackRing;

  switch (type) {
    case 'p':
      return buildPawn(bodyMat, clearMat, ringMat);
    case 'r':
      return buildRook(bodyMat, clearMat, ringMat);
    case 'n':
      return buildKnight(bodyMat, clearMat, ringMat, color);
    case 'b':
      return buildBishop(bodyMat, clearMat, ringMat);
    case 'q':
      return buildQueen(bodyMat, clearMat, ringMat);
    case 'k':
      return buildKing(bodyMat, clearMat, ringMat);
  }
}
