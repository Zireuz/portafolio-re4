# Documentación del Maletín 3D (Three.js)

## 🎬 Overview del Sistema 3D

El maletín 3D está construido con **Three.js**, una librería JavaScript para rendering 3D usando WebGL.

### Estructura Básica
```
Scene (mundo 3D)
├── Camera (perspectiva del usuario)
├── Renderer (dibuja en canvas)
├── Lights (iluminación)
└── BriefcaseGroup (geometrías del maletín)
    ├── Body (cuerpo principal)
    ├── Cover (tapa superior)
    ├── Handle (asa)
    ├── Latches (cerraduras)
    ├── Compartments (divisiones internas)
    └── Glowing Edges (bordes luminosos)
```

## 🏗️ Arquitectura de la Clase

### Constructor
```javascript
new Briefcase3D('container-id')
```

**Inicializa:**
1. Scene, Camera, Renderer
2. Iluminación
3. Geometría del maletín
4. Animation loop
5. Event listeners para resize

### Métodos Principales

#### `setupLighting()`
Define 4 fuentes de luz:

| Luz | Tipo | Color | Intensidad | Posición |
|-----|------|-------|-----------|----------|
| Main | PointLight | #c8a84b (dorado) | 2 | (5, 5, 5) |
| Ambient | AmbientLight | #4a3015 (marrón) | 0.8 | Global |
| Back | PointLight | #8b1a1a (rojo) | 1 | (-5, -3, -5) |
| Top | DirectionalLight | #ffffff (blanco) | 0.3 | (0, 10, 0) |

**Cómo ajustar:**
```javascript
// En setupLighting(), línea ~40:
const mainLight = new THREE.PointLight(0xc8a84b, 2, 100);
//                                     color  intensidad rango
```

#### `createBriefcase()`
Construye las geometrías principales:

**1. Body (Cuerpo)**
```javascript
const bodyGeometry = new THREE.BoxGeometry(3, 1.8, 1.2);
//                                         ancho alto profundo

const bodyMaterial = new THREE.MeshStandardMaterial({
  color: 0x2a1a08,           // Color base
  metalness: 0.3,            // 0-1, qué tan metálico
  roughness: 0.7,            // 0-1, qué tan rugoso
  emissive: 0x3a2510,        // Color que emite luz
  emissiveIntensity: 0.3     // 0-1, intensidad del glow
});
```

**2. Cover (Tapa)**
Similar al body, pero más delgada:
```javascript
const coverGeometry = new THREE.BoxGeometry(3, 0.15, 1.2);
```

**3. Handle (Asa)**
```javascript
const handleGeometry = new THREE.BoxGeometry(3, 0.3, 0.15);
```

**4. Latches (Cerraduras)**
Tres metálicas doradas:
- Centro: posición (0, 0.75, 0.65)
- Izquierda: (-1.4, 0.4, 0.65)
- Derecha: (1.4, 0.4, 0.65)

```javascript
const latchMaterial = new THREE.MeshStandardMaterial({
  color: 0xc8a84b,           // Dorado
  metalness: 0.8,            // Muy metálico
  roughness: 0.2,            // Muy pulido
  emissive: 0x8a7030,        // Brillo dorado
  emissiveIntensity: 0.5
});
```

#### `createCompartments()`
Crea las divisiones internas (3 compartimentos superiores):

```javascript
// Cada compartimento:
const compartment = new THREE.BoxGeometry(1.3, 0.3, 0.9);
compartment.position.set(x, 0.45, 0);  // Cambia x
```

También agrega **líneas doradas verticales** entre compartimentos.

#### `addGlowEdges()`
Crea bordes luminosos alrededor del maletín usando `EdgesGeometry`:

```javascript
const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.05, 1.85, 1.25));
const line = new THREE.LineSegments(edges, lineMaterial);
```

#### `animate()`
Loop de animación (llamada cada frame):

```javascript
animate = () => {
  requestAnimationFrame(this.animate);

  // Rotación continua
  this.briefcaseGroup.rotation.x += 0.005;
  this.briefcaseGroup.rotation.y += 0.008;
  this.briefcaseGroup.rotation.z += 0.002;

  // Movimiento arriba-abajo
  this.briefcaseGroup.position.y = Math.sin(Date.now() * 0.0005) * 0.2;

  this.renderer.render(this.scene, this.camera);
};
```

**Ajustar velocidad:**
- Rotación: cambiar `0.005`, `0.008`, `0.002`
- Bobbing: cambiar `0.0005` (velocidad) y `0.2` (amplitud)

## 🎨 Materiales Three.js

El proyecto usa `MeshStandardMaterial` (PBR - Physically Based Rendering):

```javascript
new THREE.MeshStandardMaterial({
  color: 0xRRGGBB,           // Color base (hexadecimal)
  metalness: 0.0-1.0,        // 0=mate, 1=espejo
  roughness: 0.0-1.0,        // 0=liso, 1=rugoso
  emissive: 0xRRGGBB,        // Color del brillo
  emissiveIntensity: 0.0-1.0 // Intensidad del brillo
})
```

### Ejemplos de Materiales

**Madera/Cuero:**
```javascript
{
  color: 0x2a1a08,
  metalness: 0.2,
  roughness: 0.8
}
```

**Metal Pulido:**
```javascript
{
  color: 0xc8a84b,
  metalness: 0.9,
  roughness: 0.1
}
```

**Metal Oxidado:**
```javascript
{
  color: 0x8a5028,
  metalness: 0.6,
  roughness: 0.7
}
```

## 🔧 Personalización Común

### Cambiar tamaño del maletín
En `createBriefcase()`, línea ~60:
```javascript
const bodyGeometry = new THREE.BoxGeometry(3, 1.8, 1.2);
//                                        ↑  ↑   ↑
//                                        W  H   D
```

### Cambiar colores principales
```javascript
// Línea ~65 (body):
color: 0x2a1a08,           // Cambiar a otro color
emissive: 0x3a2510,        // Cambiar brillo

// Línea ~105 (latches):
color: 0xc8a84b,           // Cambiar dorado por otro color
```

### Cambiar velocidad de rotación
En `animate()`, línea ~160:
```javascript
this.briefcaseGroup.rotation.x += 0.005;  // Más rápido: 0.01
this.briefcaseGroup.rotation.y += 0.008;  // Más rápido: 0.015
this.briefcaseGroup.rotation.z += 0.002;  // Más rápido: 0.005
```

### Cambiar iluminación
En `setupLighting()`, línea ~40:
```javascript
const mainLight = new THREE.PointLight(0xc8a84b, 2, 100);
//                                     ↑       ↑  ↑
//                                     color  intensidad rango
```

### Agregar más detalles
En `createBriefcase()`, agregar nuevos meshes:
```javascript
// Ejemplo: Agregar un emblema dorado
const embleGeometry = new THREE.BoxGeometry(0.4, 0.4, 0.05);
const embleMaterial = new THREE.MeshStandardMaterial({...});
const emblem = new THREE.Mesh(embleGeometry, embleMaterial);
emblem.position.set(0, 1.2, 0.6);
this.briefcaseGroup.add(emblem);
```

## 📐 Sistema de Coordenadas

Three.js usa un sistema de coordenadas 3D:

```
        Y (arriba-abajo)
        ↑
        |     Z (hacia adentro)
        |    /
        |   /
     ---|--→ X (izquierda-derecha)
```

**Posicionamiento:**
```javascript
mesh.position.set(x, y, z);
// x: -2 (izquierda) a 2 (derecha)
// y: -2 (abajo) a 2 (arriba)
// z: -2 (atrás) a 2 (adelante)
```

## 🎥 Cámara

La cámara está configurada en perspectiva:

```javascript
const camera = new THREE.PerspectiveCamera(75, width/height, 0.1, 1000);
camera.position.z = 3.5;  // Distancia de la cámara
```

**Cómo cambiar vista:**
```javascript
// Línea ~35:
camera.position.z = 5;  // Más lejos
camera.position.z = 2;  // Más cerca
```

## 🌟 Tips Avanzados

### Agregar sombras
```javascript
// En setupLighting():
const light = new THREE.DirectionalLight(...);
light.castShadow = true;
light.shadow.camera.left = -10;
light.shadow.camera.right = 10;
light.shadow.camera.top = 10;
light.shadow.camera.bottom = -10;
light.shadow.mapSize.width = 2048;
light.shadow.mapSize.height = 2048;

// En createBriefcase():
const mesh = new THREE.Mesh(...);
mesh.castShadow = true;
mesh.receiveShadow = true;

// En renderer setup:
renderer.shadowMap.enabled = true;
```

### Agregar texturas
```javascript
const textureLoader = new THREE.TextureLoader();
const woodTexture = textureLoader.load('textures/wood.png');

const material = new THREE.MeshStandardMaterial({
  map: woodTexture,
  ...
});
```

### Agregar más interactividad
```javascript
// En animate():
if (mouseX > 0) {
  this.briefcaseGroup.rotation.y += 0.1;
}
```

## 📚 Recursos

- **Three.js Documentation:** https://threejs.org/docs/
- **PBR Guide:** https://learnopengl.com/PBR/Theory
- **WebGL Fundamentals:** https://webglfundamentals.org/

## ❌ Troubleshooting

### El maletín no aparece
1. Verificar que `THREE` está definido en console
2. Verificar que el contenedor existe: `document.getElementById('briefcase-3d-container')`
3. Verificar que no hay errores en console

### El maletín se ve muy pequeño/grande
Cambiar `camera.position.z` en constructor

### Colores no se ven bien
Ajustar luces en `setupLighting()`, especialmente intensidad

### Muy lento en dispositivo
Reducir `renderer.setPixelRatio()` o desactivar sombras

---

**Última actualización:** 2026-06-10  
**Three.js Version:** r128 (recomendado)
