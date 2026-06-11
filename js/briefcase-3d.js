// 3D Briefcase using Three.js
export class Briefcase3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error(`Container with id "${containerId}" not found`);
      return;
    }

    // Scene setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);

    // Camera setup
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    this.camera.position.z = 3.5;

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.container.appendChild(this.renderer.domElement);

    // Lighting
    this.setupLighting();

    // Create briefcase
    this.briefcaseGroup = new THREE.Group();
    this.scene.add(this.briefcaseGroup);
    this.createBriefcase();

    // Animation loop
    this.animate();

    // Handle window resize
    window.addEventListener('resize', () => this.onWindowResize());
  }

  setupLighting() {
    // Main light - golden/warm
    const mainLight = new THREE.PointLight(0xc8a84b, 2, 100);
    mainLight.position.set(5, 5, 5);
    this.scene.add(mainLight);

    // Ambient light - soft fill
    const ambientLight = new THREE.AmbientLight(0x4a3015, 0.8);
    this.scene.add(ambientLight);

    // Back light - for rim lighting
    const backLight = new THREE.PointLight(0x8b1a1a, 1, 100);
    backLight.position.set(-5, -3, -5);
    this.scene.add(backLight);

    // Top light - subtle
    const topLight = new THREE.DirectionalLight(0xffffff, 0.3);
    topLight.position.set(0, 10, 0);
    this.scene.add(topLight);
  }

  createBriefcase() {
    // Main body
    const bodyGeometry = new THREE.BoxGeometry(3, 1.8, 1.2);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a1a08,
      metalness: 0.3,
      roughness: 0.7,
      emissive: 0x3a2510,
      emissiveIntensity: 0.3
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.z = 0;
    body.castShadow = true;
    this.briefcaseGroup.add(body);

    // Top cover
    const coverGeometry = new THREE.BoxGeometry(3, 0.15, 1.2);
    const coverMaterial = new THREE.MeshStandardMaterial({
      color: 0x3a2510,
      metalness: 0.5,
      roughness: 0.5,
      emissive: 0x5a3a1a,
      emissiveIntensity: 0.2
    });
    const cover = new THREE.Mesh(coverGeometry, coverMaterial);
    cover.position.y = 0.95;
    cover.position.z = 0;
    cover.castShadow = true;
    this.briefcaseGroup.add(cover);

    // Handle (wood/leather)
    const handleGeometry = new THREE.BoxGeometry(3, 0.3, 0.15);
    const handleMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a1a08,
      metalness: 0.2,
      roughness: 0.8
    });
    const handle = new THREE.Mesh(handleGeometry, handleMaterial);
    handle.position.y = 1.2;
    handle.position.z = 0;
    handle.castShadow = true;
    this.briefcaseGroup.add(handle);

    // Latch (metal)
    const latchGeometry = new THREE.BoxGeometry(0.3, 0.25, 0.2);
    const latchMaterial = new THREE.MeshStandardMaterial({
      color: 0xc8a84b,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x8a7030,
      emissiveIntensity: 0.5
    });
    const latch = new THREE.Mesh(latchGeometry, latchMaterial);
    latch.position.set(0, 0.75, 0.65);
    latch.castShadow = true;
    this.briefcaseGroup.add(latch);

    // Side latches
    const sideLatch1 = latch.clone();
    sideLatch1.position.set(-1.4, 0.4, 0.65);
    this.briefcaseGroup.add(sideLatch1);

    const sideLatch2 = latch.clone();
    sideLatch2.position.set(1.4, 0.4, 0.65);
    this.briefcaseGroup.add(sideLatch2);

    // Lock plate (center)
    const lockGeometry = new THREE.BoxGeometry(0.4, 0.3, 0.1);
    const lockMaterial = new THREE.MeshStandardMaterial({
      color: 0x8a7030,
      metalness: 0.6,
      roughness: 0.4
    });
    const lock = new THREE.Mesh(lockGeometry, lockMaterial);
    lock.position.set(0, 0.7, 0.7);
    lock.castShadow = true;
    this.briefcaseGroup.add(lock);

    // Add compartment indicators (inner structure visible)
    this.createCompartments();

    // Add glow effect edges
    this.addGlowEdges();
  }

  createCompartments() {
    // Top left compartment
    const comp1Geometry = new THREE.BoxGeometry(1.3, 0.3, 0.9);
    const compMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1005,
      metalness: 0.2,
      roughness: 0.8,
      emissive: 0x3a2510,
      emissiveIntensity: 0.15
    });
    const comp1 = new THREE.Mesh(comp1Geometry, compMaterial);
    comp1.position.set(-1, 0.45, 0);
    this.briefcaseGroup.add(comp1);

    // Top center compartment
    const comp2 = new THREE.Mesh(comp1Geometry.clone(), compMaterial.clone());
    comp2.position.set(0, 0.45, 0);
    this.briefcaseGroup.add(comp2);

    // Top right compartment
    const comp3 = new THREE.Mesh(comp1Geometry.clone(), compMaterial.clone());
    comp3.position.set(1, 0.45, 0);
    this.briefcaseGroup.add(comp3);

    // Add accents - golden lines
    const lineGeometry = new THREE.BoxGeometry(0.02, 0.5, 0.02);
    const lineMaterial = new THREE.MeshStandardMaterial({
      color: 0xc8a84b,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x8a7030,
      emissiveIntensity: 0.6
    });

    for (let i = -1.4; i <= 1.4; i += 0.7) {
      const line = new THREE.Mesh(lineGeometry, lineMaterial);
      line.position.set(i, 0, 0.6);
      this.briefcaseGroup.add(line);
    }
  }

  addGlowEdges() {
    // Create an outer glow using EdgeGeometry
    const edges = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(3.05, 1.85, 1.25)
    );
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({
        color: 0x8a7030,
        linewidth: 2,
        fog: false
      })
    );
    line.position.z = 0;
    this.briefcaseGroup.add(line);
  }

  animate = () => {
    requestAnimationFrame(this.animate);

    // Rotate briefcase
    this.briefcaseGroup.rotation.x += 0.005;
    this.briefcaseGroup.rotation.y += 0.008;
    this.briefcaseGroup.rotation.z += 0.002;

    // Subtle bobbing
    this.briefcaseGroup.position.y = Math.sin(Date.now() * 0.0005) * 0.2;

    // Render
    this.renderer.render(this.scene, this.camera);
  };

  onWindowResize = () => {
    if (!this.container) return;

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  dispose() {
    if (this.renderer) {
      this.renderer.dispose();
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
