// Main application entry point
import { Briefcase3D } from './briefcase-3d.js';
import { InventoryManager } from './inventory.js';

// Global instances
let briefcase3D = null;
let inventoryManager = null;

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  // Initialize 3D briefcase
  const canvas3dContainer = document.getElementById('briefcase-3d-container');
  if (canvas3dContainer && typeof THREE !== 'undefined') {
    briefcase3D = new Briefcase3D('briefcase-3d-container');
  } else {
    console.warn('Three.js not loaded or container not found');
  }

  // Initialize inventory manager
  inventoryManager = new InventoryManager();
  inventoryManager.setupEventListeners();
}

// Global functions for HTML event handlers
window.openInventory = () => {
  if (inventoryManager) {
    inventoryManager.openInventory();
  }
};

window.setTab = (el, tab) => {
  if (inventoryManager) {
    inventoryManager.setTab(el, tab);
  }
};

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (briefcase3D) {
    briefcase3D.dispose();
  }
});
