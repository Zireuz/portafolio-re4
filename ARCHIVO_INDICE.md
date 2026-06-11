# 📑 Índice de Archivos del Proyecto

## 🎯 Archivo Principal
- **[index-new.html](index-new.html)** - HTML refactorizado v2.0 (úsalo en lugar del antiguo)

## 📚 Documentación

### Guías Principales
- **[README.md](README.md)** - Documentación completa del proyecto (LÉEME PRIMERO)
- **[GUIA_CAMBIOS.md](GUIA_CAMBIOS.md)** - Resumen de cambios y guía rápida
- **[DOCS_3D.md](DOCS_3D.md)** - Documentación detallada del maletín 3D con Three.js
- **[ARCHIVO_INDICE.md](ARCHIVO_INDICE.md)** - Este archivo (para navegar)

## 🎨 Estilos (CSS)

### Archivos CSS
```
css/
├── variables.css
│   └── Variables de tema, colores, fuentes, transiciones
│       - Colores RE4 (dorado, marrón, etc)
│       - Fuentes (Share Tech Mono, Oswald)
│       - Tiempos de transición globales
│       ⚙️ MODIFICAR AQUÍ para cambiar tema completo
│
├── intro.css
│   └── Estilos de pantalla de introducción
│       - Contenedor 3D y canvas
│       - Animaciones de texto (fade-in)
│       - Efecto glow del maletín
│       - Escanlines vintage
│       - Botón de apertura
│       ⚙️ MODIFICAR AQUÍ para cambiar intro
│
└── inventory.css
    └── Estilos del sistema de inventario
        - Grid de celdas (10×8)
        - Items posicionados
        - Paneles (grid, detalle, perfil)
        - Tabs y controles
        - Animaciones de items
        ⚙️ MODIFICAR AQUÍ para cambiar UI inventario
```

## 💾 Datos (JavaScript)

### Archivo de Items
```
js/items.js
├── Exporta: ITEMS (objeto con datos)
├── Estructura:
│   ├── projects: 4 proyectos
│   │   ├── MacroDev
│   │   ├── MacroDev Terminal
│   │   ├── Carrito React
│   │   └── MacroDev Landing
│   ├── skills: 7 habilidades
│   │   ├── React.js
│   │   ├── Node.js
│   │   ├── MongoDB
│   │   ├── Vite
│   │   ├── Tailwind CSS
│   │   ├── Git/GitHub
│   │   └── Pedagogía
│   └── contact: 2 items
│       ├── GitHub
│       └── Ubicación
├── Cada item tiene: id, name, type, desc, tags, cols, rows, col, row, color, stroke, links, icon, previewIcon
└── ⚙️ EDITAR AQUÍ para agregar/modificar items
```

## 🎮 Lógica (JavaScript)

### Archivo de Lógica 3D
```
js/briefcase-3d.js
├── Clase: Briefcase3D
├── Responsabilidades:
│   ├── Inicializar Scene, Camera, Renderer de Three.js
│   ├── Crear geometría del maletín
│   ├── Configurar iluminación (4 luces)
│   ├── Animar rotación y bobbing
│   └── Manejar resize de ventana
├── Métodos públicos:
│   ├── constructor(containerId)
│   └── dispose()
├── Métodos privados:
│   ├── setupLighting()
│   ├── createBriefcase()
│   ├── createCompartments()
│   ├── addGlowEdges()
│   ├── animate()
│   └── onWindowResize()
└── ⚙️ MODIFICAR AQUÍ para cambiar:
    ├── Apariencia 3D del maletín
    ├── Colores y materiales
    ├── Iluminación
    ├── Velocidad de rotación
    └── Geometrías
```

### Archivo de Lógica Inventario
```
js/inventory.js
├── Clase: InventoryManager
├── Responsabilidades:
│   ├── Construir grid de celdas
│   ├── Colocar items en grid
│   ├── Manejar selección de items
│   ├── Cambiar tabs (proyectos/skills/contacto)
│   ├── Mostrar detalle de items
│   └── Abrir/cerrar inventario
├── Métodos públicos:
│   ├── buildGrid()
│   ├── placeItems(tab)
│   ├── selectItem(item)
│   ├── setTab(element, tabName)
│   ├── openInventory()
│   └── setupEventListeners()
└── ⚙️ MODIFICAR AQUÍ para cambiar:
    ├── Comportamiento del inventario
    ├── Interacciones
    └── Lógica de selección
```

### Archivo Principal
```
js/main.js
├── Entry point de la aplicación
├── Responsabilidades:
│   ├── Esperar a que el DOM cargue
│   ├── Instanciar Briefcase3D
│   ├── Instanciar InventoryManager
│   ├── Configurar event listeners
│   └── Exponer funciones globales
├── Funciones globales (para HTML):
│   ├── window.openInventory()
│   ├── window.setTab(el, tab)
├── Cleanup on beforeunload
└── ⚙️ MODIFICAR AQUÍ para:
    ├── Cambiar lógica de inicialización
    ├── Agregar nuevos managers
    └── Modificar flujo de la app
```

## 🗂️ Carpetas Auxiliares

```
models/
└── (En el futuro) Guardar aquí modelos 3D (.glb, .gltf)
    ├── briefcase.glb
    ├── items.glb
    └── etc
```

## 🔗 Relaciones entre Archivos

```
index-new.html
├── Importa: css/variables.css
├── Importa: css/intro.css
├── Importa: css/inventory.css
├── Importa: Three.js (CDN)
└── Importa: js/main.js (módulo)
    └── Importa:
        ├── js/briefcase-3d.js
        │   └── Usa: THREE (global)
        ├── js/inventory.js
        │   └── Importa: js/items.js
        └── js/items.js
            └── Define: ITEMS
```

## 📊 Flujo de Inicialización

```
1. Navegador carga index-new.html
2. Se cargan todos los CSS (variables, intro, inventory)
3. Se carga Three.js desde CDN
4. Se ejecuta js/main.js:
   ├── Espera DOMContentLoaded
   ├── Crea Briefcase3D
   │   └── Renderiza maletín 3D
   ├── Crea InventoryManager
   └── Configura listeners
5. Usuario ve intro con maletín 3D animado
6. Usuario hace click en "Abrir maletín"
   ├── Fade out intro
   ├── Show inventory
   ├── Build grid
   └── Place items de tab "projects"
7. Usuario interactúa (tabs, items)
```

## 🚀 Próximos Pasos

### Corto Plazo
1. [ ] Probar index-new.html en navegador
2. [ ] Verificar que 3D funciona
3. [ ] Agregar más proyectos en items.js
4. [ ] Personalizar colores en variables.css

### Mediano Plazo
1. [ ] Importar modelo 3D .glb
2. [ ] Agregar efectos de partículas
3. [ ] Mejorar iluminación
4. [ ] Agregar sonidos retro

### Largo Plazo
1. [ ] Agregar animación al abrir maletín
2. [ ] Implementar guardado de items
3. [ ] API REST para items dinámicos
4. [ ] Modo multiplayer

## ✅ Checklist de Uso

- [ ] Leí README.md
- [ ] Entiendo la estructura de carpetas
- [ ] He visto la documentación de 3D
- [ ] He probado index-new.html en navegador
- [ ] He agregado un nuevo item en js/items.js
- [ ] He personalizado colores en css/variables.css
- [ ] He hecho commit con los cambios
- [ ] Estoy listo para deployar

---

**Última actualización:** 2026-06-10  
**Versión:** 2.0 (Modular + 3D)  
**Status:** ✅ Completamente documentado
