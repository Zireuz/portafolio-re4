# 🚀 QUICK START - Lee Esto Primero

## ⚡ TL;DR (Lo Esencial)

Tu `index.html` ha sido **refactorizado en 9 archivos modulares** con un **maletín 3D espectacular** hecho con Three.js.

### 3 Cosas que Debes Hacer Ahora:

1. **Abre en navegador:**
   ```
   index-new.html → Click derecho → Open with Live Server
   ```

2. **Verifica que funcione:**
   - ✅ Ves maletín 3D rotando en intro
   - ✅ Click "Abrir maletín" abre inventario
   - ✅ Items aparecen en grid
   - ✅ Clicks en items muestran detalle

3. **Cuando esté listo, actívalo:**
   ```
   Renombra: index.html → index-old.html
   Renombra: index-new.html → index.html
   ```

---

## 📁 Lo Nuevo

```
ANTES: index.html (1000+ líneas)
AHORA: 
  ├── index-new.html (140 líneas limpias)
  ├── css/ (3 archivos modulares)
  ├── js/ (4 módulos)
  └── Documentación completa
```

---

## 🎮 Cambios Principales

### ✨ Maletín 3D (NEW!)
- Renderizado con Three.js
- Rotación continua + bobbing
- 4 luces dinámicas
- Materiales realistas
- Compartimentos y detalles dorados

### 📦 Modularidad (NEW!)
- CSS dividido por secciones
- JavaScript en módulos (import/export)
- Datos separados de lógica
- Fácil de mantener y escalar

### 📚 Documentación (NEW!)
- README completo
- Guía de cambios
- Docs de 3D
- Índice de archivos

---

## 🔧 Agregar Nuevos Items

**Archivo:** `js/items.js`

Copia esto y pégalo en `ITEMS.projects`:

```javascript
{
  id: 'mi-nuevo-proyecto',
  name: 'Mi Nuevo Proyecto',
  type: 'Categoría · Tecnologías',
  desc: 'Descripción de qué hace...',
  tags: ['React', 'Node.js', 'MongoDB'],
  cols: 3, rows: 2,              // Tamaño en grid
  col: 0, row: 0,                // Posición (ajusta)
  color: '#1a3a1a',              // Color fondo
  stroke: '#2d6b2d',             // Color borde
  links: [
    { label: 'Ver repo', url: 'https://github.com/...', primary: true },
    { label: 'Demo', url: 'https://...', primary: false }
  ],
  icon: `<svg width="56">...</svg>`,       // SVG pequeño
  previewIcon: `<svg width="64">...</svg>` // SVG grande
}
```

---

## 🎨 Cambiar Colores

**Archivo:** `css/variables.css`

```css
:root {
  --re-gold: #c8a84b;    ← Cambiar color dorado
  --re-text: #e8d5a0;    ← Cambiar texto
  --re-bg: #0a0a0a;      ← Cambiar fondo
  /* Los demás también... */
}
```

Eso es. Automáticamente se aplica a todo.

---

## 📚 Documentación Disponible

Léelos en este orden:

1. **[README.md](README.md)** - Guía completa (15 min)
2. **[GUIA_CAMBIOS.md](GUIA_CAMBIOS.md)** - Resumen rápido (5 min)
3. **[DOCS_3D.md](DOCS_3D.md)** - Para personalizar 3D (10 min)
4. **[ARCHIVO_INDICE.md](ARCHIVO_INDICE.md)** - Mapeo de archivos (5 min)

---

## 🎯 Próximos Pasos

### Hoy
- [ ] Abre index-new.html
- [ ] Verifica que 3D funcione
- [ ] Prueba los tabs

### Esta semana
- [ ] Agrega tus últimos proyectos en items.js
- [ ] Personaliza colores en variables.css
- [ ] Lee README.md completo

### Este mes
- [ ] Importa modelo 3D .glb real (si quieres)
- [ ] Agrega efectos/partículas
- [ ] Activa index-new.html como principal

---

## 🐛 Troubleshooting

### "No veo el maletín 3D"
```
1. Abre DevTools (F12)
2. Console: escribe THREE
3. Debe salir un objeto
4. Si no, verificar conexión a CDN
```

### "Los items no aparecen"
```
1. DevTools Console
2. Escribe: ITEMS
3. Debe mostrar todos los datos
4. Si no, verificar js/items.js
```

### "Dice error en console"
```
Copia el error completo
Búscalo en:
- README.md (sección Debugging)
- DOCS_3D.md (sección Troubleshooting)
```

---

## 💡 Tips Útiles

### Cambiar velocidad de rotación del 3D
**Archivo:** `js/briefcase-3d.js`, busca `animate()`:
```javascript
this.briefcaseGroup.rotation.x += 0.005;  // Cambiar por 0.01 (más rápido)
this.briefcaseGroup.rotation.y += 0.008;  // Cambiar
```

### Cambiar tamaño del maletín
**Archivo:** `js/briefcase-3d.js`, busca `createBriefcase()`:
```javascript
const bodyGeometry = new THREE.BoxGeometry(3, 1.8, 1.2);
//                                        ↑  ↑   ↑
//                                    ancho alto profundo
```

### Agregar más items sin que se solapen
En `js/items.js`, cada item tiene `col` y `row`:
```javascript
col: 0, row: 0,   // Posición X, Y en grid
cols: 3, rows: 2, // Tamaño ancho, alto
```

Grid es 10×8 celdas. Planifica antes.

---

## 📞 Preguntas Frecuentes

**P: ¿Tengo que hacer algo especial para deployar?**  
A: No. Solo reemplaza `index.html` por `index-new.html` y push a GitHub. GitHub Pages lo detecta automáticamente.

**P: ¿Necesito instalar librerías?**  
A: No. Three.js viene del CDN. No necesitas npm ni nada.

**P: ¿Puedo cambiar el tema completo?**  
A: Sí. Edita `css/variables.css` y listo.

**P: ¿Cómo agrego un modelo 3D real?**  
A: Guárdalo en `models/`, modifica `js/briefcase-3d.js` para cargar con GLTFLoader. Ver DOCS_3D.md.

**P: ¿Funciona en móvil?**  
A: Sí, pero el 3D puede ser lento. Para optimizar, ver README.md.

---

## ✅ Checklist Inicial

```
Estructura:
☐ Veo carpeta css/ con 3 archivos
☐ Veo carpeta js/ con 4 archivos
☐ Veo index-new.html

Documentación:
☐ Existe README.md
☐ Existe GUIA_CAMBIOS.md
☐ Existe DOCS_3D.md

Funcional:
☐ Abro index-new.html
☐ Veo intro con maletín 3D
☐ El maletín rota
☐ Click "Abrir maletín" funciona
☐ Veo items en grid
☐ Click en item muestra detalle
☐ Links funcionan
```

---

## 🎉 ¡Listo!

Tu portfolio está **profesional, modular y espectacular**.

**Próximo paso:** Abre `index-new.html` en el navegador y ¡disfruta el resultado!

```
                    ╔════════════════╗
                    ║  ¡ABRE AHORA!  ║
                    ║  index-new.html║
                    ╚════════════════╝
```

---

**Versión:** 2.0  
**Status:** ✅ Listo para usar  
**Tiempo de setup:** ~2 minutos  
**Tiempo de customización:** ~30 minutos  

¡Que disfrutes! 🚀
