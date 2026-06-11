// Inventory Logic
import { ITEMS } from './items.js';

export class InventoryManager {
  constructor() {
    this.currentTab = 'projects';
    this.selectedItem = null;
  }

  buildGrid() {
    const grid = document.getElementById('cell-grid');
    grid.innerHTML = '';
    for (let i = 0; i < 80; i++) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      grid.appendChild(cell);
    }
  }

  placeItems(tab) {
    const container = document.getElementById('grid-container');
    container.querySelectorAll('.inv-item').forEach(el => el.remove());

    const items = ITEMS[tab] || [];
    const CELL = 32;

    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'inv-item';
      el.id = 'item-' + item.id;
      el.style.cssText = `
        left: ${item.col * CELL}px;
        top: ${item.row * CELL}px;
        width: ${item.cols * CELL - 2}px;
        height: ${item.rows * CELL - 2}px;
        background: ${item.color};
        border-color: ${item.stroke};
      `;
      el.innerHTML = item.icon + `<div class="item-label">${item.cols}×${item.rows}</div>`;
      el.addEventListener('click', () => this.selectItem(item));
      el.addEventListener('mouseenter', () => {
        el.style.borderColor = '#c8a84b';
      });
      el.addEventListener('mouseleave', () => {
        if (this.selectedItem?.id !== item.id) el.style.borderColor = item.stroke;
      });
      container.appendChild(el);
    });
  }

  selectItem(item) {
    this.selectedItem = item;
    document.querySelectorAll('.inv-item').forEach(el => {
      const id = el.id.replace('item-', '');
      const orig = (ITEMS[this.currentTab] || []).find(i => i.id === id);
      if (orig) el.style.borderColor = orig.stroke;
    });
    const el = document.getElementById('item-' + item.id);
    if (el) el.style.borderColor = '#c8a84b';

    document.getElementById('detail-empty').style.display = 'none';
    const content = document.getElementById('detail-content');
    content.classList.add('visible');

    document.getElementById('detail-preview').innerHTML =
      item.previewIcon +
      `<div class="detail-preview-label">${item.type}</div>`;

    document.getElementById('detail-name').textContent = item.name;
    document.getElementById('detail-type').textContent = item.type;
    document.getElementById('detail-desc').textContent = item.desc;

    const tagsEl = document.getElementById('detail-tags');
    tagsEl.innerHTML = item.tags.map(t => `<span class="tag">${t}</span>`).join('');

    const actionsEl = document.getElementById('detail-actions');
    if (item.links && item.links.length > 0) {
      actionsEl.innerHTML = item.links.map(l =>
        `<a href="${l.url}" target="_blank" class="action-btn ${l.primary ? 'primary' : 'secondary'}">
          ${l.primary ? '▶ ' : '→ '}${l.label}
        </a>`
      ).join('');
    } else {
      actionsEl.innerHTML = `<div style="font-size:10px; color:var(--re-text-dim); padding:4px 0;">Sin links externos</div>`;
    }
  }

  setTab(el, tab) {
    document.querySelectorAll('.inv-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    this.currentTab = tab;
    this.selectedItem = null;
    document.getElementById('detail-empty').style.display = '';
    document.getElementById('detail-content').classList.remove('visible');
    this.placeItems(tab);
  }

  openInventory() {
    const intro = document.getElementById('intro-screen');
    intro.classList.add('fade-out');
    setTimeout(() => {
      intro.style.display = 'none';
      const inv = document.getElementById('inventory-screen');
      inv.classList.add('visible');
      this.buildGrid();
      this.placeItems('projects');
    }, 800);
  }

openInventory() {
  const intro = document.getElementById('intro-screen');
  intro.classList.add('fade-out');
  setTimeout(() => {
    intro.style.display = 'none';
    const inv = document.getElementById('inventory-screen');
    inv.classList.add('visible');
    this.buildGrid();
    this.placeItems('projects');
  }, 800);
}


closeInventory() {
  const inv = document.getElementById('inventory-screen');
  inv.classList.remove('visible'); // Oculta el inventario

  const intro = document.getElementById('intro-screen');
  // 🟢 En lugar de intro.style.display = 'block', hacemos esto:
  intro.style.display = ''; // Borra el inline style y deja que el CSS original tome el control
  intro.classList.remove('fade-out'); // Quita el desvanecimiento para que vuelva a ser opaca
}

setupEventListeners() {
  // Tab clicks
  document.querySelectorAll('.inv-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab');
      this.setTab(tab, tabName);
    });
  });

  // Open inventory button
  const confirmBtn = document.querySelector('.confirm-btn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => this.openInventory());
  }

  // 🟢 INCRASTADO: Evento para el botón HTML "ATRÁS" (.close-inventory-btn)
  const closeBtn = document.querySelector('.close-inventory-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => this.closeInventory());
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    // Abrir con la tecla 'A'
    if (e.key === 'a' || e.key === 'A') {
      const intro = document.getElementById('intro-screen');
      if (intro.style.display !== 'none' && !intro.classList.contains('fade-out')) {
        this.openInventory();
      }
    }

    // 🟢 INCRUSTADO: Cerrar con la tecla 'Escape'
    if (e.key === 'Escape') {
      const inv = document.getElementById('inventory-screen');
      // Solo cerramos si el inventario está visible actualmente
      if (inv && inv.classList.contains('visible')) {
        this.closeInventory();
      }
    }
  });
}
}
