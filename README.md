<div align="center">

<table>
  <tr>
    <td align="center" bgcolor="#0d1117" style="padding: 40px; border: 2px solid #38bdf8; border-radius: 12px;">
      <br />
      <sub>⚡ ORIGINAL PROJECT BY ⚡</sub>
      <h1 style="font-size: 2.8rem; margin: 10px 0; color: #ffffff; letter-spacing: 1px;">William Londoño Morales</h1>
      <h2 style="font-size: 2rem; margin: 5px 0; color: #38bdf8; letter-spacing: 2px;">✨ ZIREUZ ✨</h2>
      <p style="font-size: 1.2rem; color: #8b949e; max-width: 550px; margin-top: 15px;">
        <b>Software Developer & Systems Architect</b><br />
        Crafting high-performance applications and clean, production-ready code.
      </p>
      <br />
      <a href="mailto:willdevmor@gmail.com">
        <img src="https://img.shields.io/badge/Email-Contact%20Me-blue?style=for-the-badge&logo=gmail&logoColor=white&color=1473e6" alt="Email" />
      </a>
      <a href="https://linkedin.com/in/zireuz-software">
        <img src="https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin&logoColor=white&color=0077b5" alt="LinkedIn" />
      </a>
      <a href="https://github.com/Zireuz">
        <img src="https://img.shields.io/badge/GitHub-Zireuz%20Hub-black?style=for-the-badge&logo=github&logoColor=white&color=24292e" alt="GitHub" />
      </a>
      <br /><br />
    </td>
  </tr>
</table>


# Portfolio Landing - RE4 Briefcase Edition

## 📁 Estructura del Proyecto

Este es un portfolio interactivo inspirado en el maletín de Resident Evil 4 (RE4). La lógica ha sido dividida en módulos separados para mejorar la mantenibilidad y escalabilidad.

### Organización de Carpetas

```
portafolio-landing/
├── css/
│   ├── variables.css      # Variables de tema y reset global
│   ├── intro.css          # Estilos intro y 3D briefcase
│   └── inventory.css      # Estilos del inventario RE4
├── js/
│   ├── items.js           # Datos de proyectos, skills y contacto
│   ├── briefcase-3d.js    # Lógica 3D del maletín (Three.js)
│   ├── inventory.js       # Gestor del inventario
│   └── main.js            # Entry point y orquestación
├── models/                # (Futuro) Modelos 3D exportados
├── index-new.html         # HTML refactorizado (v2.0)
└── README.md             # Esta documentación
```

## 🎨 Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsive, variables CSS, gradientes
- **JavaScript ES6+** - Módulos, clases, arrow functions
- **Three.js** - Rendering 3D del maletín
- **Tema RE4** - Colores dorados, marrón oscuro, efecto vintage

## 🏗️ Arquitectura de Módulos

### `css/variables.css`
Define las variables de tema globales y reset CSS.

**Variables principales:**
- `--re-bg` - Fondo principal (#0a0a0a)
- `--re-gold` - Color dorado (#c8a84b)
- `--re-text` - Texto principal (#e8d5a0)
- `--font-mono` - Fuente monoespaciada
- `--font-display` - Fuente para títulos

### `css/intro.css`
Estilos exclusivos de la pantalla de introducción:
- Contenedor 3D y canvas
- Animaciones de texto
- Efecto glow del maletín
- Escanlines vintage

### `css/inventory.css`
Estilos del sistema de inventario:
- Grid de celdas (10×8)
- Paneles (grid, detalle, perfil)
- Tabs y controles
- Animaciones de items

### `js/items.js`
**Exporta:** `ITEMS` - Objeto con tres categorías

```javascript
ITEMS = {
  projects: [...],  // 4 proyectos
  skills: [...],    // 7 habilidades
  contact: [...]    // 2 items de contacto
}
```

Cada item tiene:
- `id`, `name`, `type`, `desc`, `tags`
- `cols`, `rows`, `col`, `row` (posición en grid)
- `color`, `stroke` (styling)
- `links` (botones de acción)
- `icon`, `previewIcon` (SVG inline)

### `js/briefcase-3d.js`
**Clase:** `Briefcase3D`

Maneja todo lo relacionado con el maletín 3D:
- Inicialización de scene/camera/renderer
- Creación de geometrías (cuerpo, tapa, handle, latches)
- Sistema de iluminación (punto, ambiente, rim light)
- Animación continua (rotación + bobbing)
- Redimensionamiento responsivo

**Constructor:**
```javascript
const briefcase = new Briefcase3D('container-id');
```

**Métodos públicos:**
- `dispose()` - Limpieza de recursos

### `js/inventory.js`
**Clase:** `InventoryManager`

Gestiona toda la lógica del inventario:
- Construcción del grid
- Colocación de items
- Selección y detalle de items
- Cambio de tabs
- Event listeners

**Métodos públicos:**
- `setTab(element, tabName)` - Cambiar pestaña
- `selectItem(item)` - Seleccionar item
- `openInventory()` - Abrir maletín
- `buildGrid()` - Crear grid de celdas
- `placeItems(tab)` - Colocar items del tab

### `js/main.js`
**Entry point** de la aplicación.

Responsabilidades:
1. Esperar a que el DOM cargue
2. Instanciar `Briefcase3D`
3. Instanciar `InventoryManager`
4. Configurar event listeners globales
5. Exponer funciones globales para HTML
6. Cleanup en beforeunload

**Funciones globales:**
```javascript
window.openInventory()  // Abre el inventario
window.setTab(el, tab)  // Cambia de tab
```

## 🎮 Flujo de Interacción

1. **Inicio**: Se carga index-new.html
   - Se inicializa el 3D briefcase
   - Se muestra la pantalla de intro
   - El maletín rota en 3D con iluminación dinámica

2. **Interacción del usuario**:
   - Click en "Abrir maletín" O presiona [A]
   - Se abre el inventario con animación fade-out

3. **Inventario**:
   - Usuario selecciona tab (Proyectos, Skills, Contacto)
   - Items se mostrar en grid
   - Click en item → detalle en panel derecho
   - Links de acción (botones primarios/secundarios)

## 🚀 Cómo Usar

### Desarrollo

1. **Abrir en Live Server** (VS Code):
   - Click derecho en `index-new.html`
   - "Open with Live Server"

2. **Reemplazar index.html** (cuando esté listo):
   ```bash
   mv index-new.html index.html
   mv index.html index-old.html  # backup
   ```

3. **Editar items**:
   - Modificar `js/items.js`
   - Agregar nuevas propiedades al objeto `ITEMS`

4. **Personalizar tema**:
   - Editar `css/variables.css`
   - Variables CSS automáticamente afectan todo

### Customización del 3D Briefcase

En `js/briefcase-3d.js`:
- `createBriefcase()` - Cambiar geometrías
- `setupLighting()` - Ajustar iluminación
- `animate()` - Modificar rotación/movimiento

Cambiar colores (línea ~30):
```javascript
color: 0x2a1a08,        // Marrón oscuro
emissive: 0x3a2510,     // Brillo
metalness: 0.3,         // Metálico
roughness: 0.7          // Rugosidad
```

## 📦 Dependencias Externas

- **Three.js** - v128+ (CDN)
- **Google Fonts** - Share Tech Mono, Oswald (importadas en CSS)

## 🔍 Debugging

### Three.js No Carga
Verificar en DevTools:
```javascript
console.log(typeof THREE);  // Debe ser 'object'
```

### Items No Aparecen
Verificar en Console:
```javascript
console.log(window.ITEMS);  // Debe mostrar objeto
```

### Tamaño Canvas Incorrecto
Revisar `onWindowResize()` en `briefcase-3d.js`

## 🎯 Próximas Mejoras

- [ ] Modelos 3D más detallados (glTF/GLTF)
- [ ] Efectos de partículas al abrir maletín
- [ ] Animación de items siendo guardados
- [ ] Sonidos retro RE4
- [ ] Mobile touch interactions
- [ ] Exportar/compartir items como imagen
- [ ] Modo oscuro/claro
- [ ] API REST para items dinámicos

## 📝 Notas

- El tema está completamente basado en RE4
- Los colores usan las variables CSS para fácil personalización
- Todo es modular: fácil agregar nuevas categorías
- Three.js proporciona soporte para navegadores modernos
- Responsive design considerando pantallas pequeñas

## 👤 Autor

William Londoño - Desarrollador Full Stack
Roldanillo, Colombia

---

**Versión:** 2.0 (Refactorizada con arquitectura modular)  
**Última actualización:** 2026-06-10
