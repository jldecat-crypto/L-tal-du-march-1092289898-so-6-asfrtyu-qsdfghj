/**
 * L'Étal du Marché - Database Engine (V4)
 * Base vide par défaut (zéro vente, zéro vendeur), Gestion des Stocks & Rôles Personnalisables
 */

const DB_NAME = 'etal_marche_v4_db';
const DB_VERSION = 1;

// Produits initiaux du tableau Excel avec gestion des stocks
const DEFAULT_PRODUCTS = [
  {
    id: 'confiture',
    name: 'Confiture Artisanale',
    unit: 'pot',
    unitLabel: 'pots',
    unitFullName: 'Pot de confiture (pot)',
    unitDesc: 'Prix par pot (artisanale)',
    price: 2.50,
    step: 1,
    stock: 30, // Stock initial en pots
    minStock: 5,
    trackStock: true,
    image: 'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&w=400&q=80',
    active: true
  },
  {
    id: 'oeufs',
    name: 'Œufs Frais de Ferme',
    unit: 'unité',
    unitLabel: 'œufs',
    unitFullName: "À l'unité ou douzaine (pièce)",
    unitDesc: "Prix à l'unité (~3,50€ les 12)",
    price: 0.29166667,
    step: 1,
    quickPack: 12,
    quickPackLabel: '+12 (Douzaine 3.50€)',
    stock: 60, // Stock initial en unités d'œufs (ex: 5 douzaines)
    minStock: 12,
    trackStock: true,
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=400&q=80',
    active: true
  },
  {
    id: 'peches',
    name: 'Pêches de Saison',
    unit: 'kg',
    unitLabel: 'kg',
    unitFullName: 'Kilogramme (kg)',
    unitDesc: 'Prix au kg (verger)',
    price: 2.50,
    step: 0.5,
    stock: 25, // Stock initial en kg
    minStock: 5,
    trackStock: true,
    image: 'https://images.unsplash.com/photo-1629828874514-c1e5103f2150?auto=format&fit=crop&w=400&q=80',
    active: true
  },
  {
    id: 'pommes',
    name: 'Pommes Croquantes',
    unit: 'kg',
    unitLabel: 'kg',
    unitFullName: 'Kilogramme (kg)',
    unitDesc: 'Prix au kg (verger)',
    price: 2.00,
    step: 0.5,
    stock: 40, // Stock initial en kg
    minStock: 8,
    trackStock: true,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80',
    active: true
  },
  {
    id: 'noix',
    name: 'Noix Sèches',
    unit: 'kg',
    unitLabel: 'kg',
    unitFullName: 'Kilogramme (kg)',
    unitDesc: 'Prix au kg (récolte)',
    price: 3.00,
    step: 0.5,
    stock: 20, // Stock initial en kg
    minStock: 4,
    trackStock: true,
    image: 'https://images.unsplash.com/photo-1588615419957-4629d8924b2f?auto=format&fit=crop&w=400&q=80',
    active: true
  },
  {
    id: 'potirons',
    name: 'Potirons & Courges',
    unit: 'kg',
    unitLabel: 'kg',
    unitFullName: 'Kilogramme (kg)',
    unitDesc: 'Prix au kg (potager)',
    price: 1.50,
    step: 0.5,
    stock: 35, // Stock initial en kg
    minStock: 5,
    trackStock: true,
    image: 'https://images.unsplash.com/photo-1506917728037-b9bf01ac4776?auto=format&fit=crop&w=400&q=80',
    active: true
  }
];

// APPLICATION VIDE PAR DÉFAUT (Demande explicite de l'utilisateur)
const DEFAULT_USERS = [];
const DEFAULT_SALES = [];

class MarketDB {
  constructor() {
    this.db = null;
    this.isIndexedDBSupported = typeof indexedDB !== 'undefined';
  }

  async init() {
    return new Promise((resolve) => {
      if (!this.isIndexedDBSupported) {
        this._initLocalStorage();
        resolve(this);
        return;
      }

      let settled = false;
      const fallbackTimer = setTimeout(() => {
        if (!settled) {
          settled = true;
          this.db = null;
          this._initLocalStorage();
          resolve(this);
        }
      }, 1500);

      try {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains('products')) db.createObjectStore('products', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('users')) db.createObjectStore('users', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('sales')) {
            const s = db.createObjectStore('sales', { keyPath: 'id' });
            s.createIndex('date', 'date', { unique: false });
          }
          if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
        };

        request.onsuccess = async (event) => {
          if (settled) return;
          settled = true;
          clearTimeout(fallbackTimer);
          this.db = event.target.result;
          await this._seedIfEmpty();
          resolve(this);
        };

        request.onerror = () => {
          if (settled) return;
          settled = true;
          clearTimeout(fallbackTimer);
          this._initLocalStorage();
          resolve(this);
        };
      } catch (e) {
        if (!settled) {
          settled = true;
          clearTimeout(fallbackTimer);
          this._initLocalStorage();
          resolve(this);
        }
      }
    });
  }

  async _seedIfEmpty() {
    const products = await this.getProducts();
    if (products.length === 0) {
      for (const p of DEFAULT_PRODUCTS) await this.saveProduct(p);
    }
    // Users et Sales restent intentionnellement VIDES par défaut
  }

  _initLocalStorage() {
    if (!localStorage.getItem('etal_v4_products')) localStorage.setItem('etal_v4_products', JSON.stringify(DEFAULT_PRODUCTS));
    if (!localStorage.getItem('etal_v4_users')) localStorage.setItem('etal_v4_users', JSON.stringify([]));
    if (!localStorage.getItem('etal_v4_sales')) localStorage.setItem('etal_v4_sales', JSON.stringify([]));
    if (!localStorage.getItem('etal_v4_settings')) localStorage.setItem('etal_v4_settings', JSON.stringify({}));
  }

  // PRODUITS & GESTION DES STOCKS
  async getProducts() {
    if (!this.db) return JSON.parse(localStorage.getItem('etal_v4_products') || '[]');
    return new Promise((resolve) => {
      const tx = this.db.transaction('products', 'readonly');
      const req = tx.objectStore('products').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  async saveProduct(product) {
    if (product.stock === undefined || product.stock === null) product.stock = 20;
    if (product.minStock === undefined) product.minStock = 5;
    if (product.trackStock === undefined) product.trackStock = true;

    if (!this.db) {
      const list = await this.getProducts();
      const idx = list.findIndex(p => p.id === product.id);
      if (idx >= 0) list[idx] = product; else list.push(product);
      localStorage.setItem('etal_v4_products', JSON.stringify(list));
      return product;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('products', 'readwrite');
      tx.objectStore('products').put(product);
      tx.oncomplete = () => resolve(product);
      tx.onerror = () => reject(tx.error);
    });
  }

  // DÉCRÉMENTATION DU STOCK APRÈS UNE VENTE
  async decrementStocks(soldItems) {
    const products = await this.getProducts();
    for (const [pId, item] of Object.entries(soldItems)) {
      const p = products.find(prod => prod.id === pId);
      if (p && p.trackStock) {
        const qty = Number(item.qty) || 0;
        p.stock = Math.max(0, Math.round((Number(p.stock) - qty) * 100) / 100);
        await this.saveProduct(p);
      }
    }
    return true;
  }

  // RÉAPPROVISIONNEMENT DU STOCK
  async updateStock(productId, newStock) {
    const products = await this.getProducts();
    const p = products.find(prod => prod.id === productId);
    if (!p) return null;
    p.stock = Math.max(0, Math.round(Number(newStock) * 100) / 100);
    return await this.saveProduct(p);
  }

  // UTILISATEURS
  async getUsers() {
    if (!this.db) return JSON.parse(localStorage.getItem('etal_v4_users') || '[]');
    return new Promise((resolve) => {
      const tx = this.db.transaction('users', 'readonly');
      const req = tx.objectStore('users').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  async saveUser(user) {
    if (!this.db) {
      const list = await this.getUsers();
      const idx = list.findIndex(u => u.id === user.id);
      if (idx >= 0) list[idx] = user; else list.push(user);
      localStorage.setItem('etal_v4_users', JSON.stringify(list));
      return user;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('users', 'readwrite');
      tx.objectStore('users').put(user);
      tx.oncomplete = () => resolve(user);
      tx.onerror = () => reject(tx.error);
    });
  }

  async deleteUser(userId) {
    if (!this.db) {
      let list = await this.getUsers();
      list = list.filter(u => u.id !== userId);
      localStorage.setItem('etal_v4_users', JSON.stringify(list));
      return true;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('users', 'readwrite');
      tx.objectStore('users').delete(userId);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  // VENTES
  async getSales() {
    if (!this.db) {
      const list = JSON.parse(localStorage.getItem('etal_v4_sales') || '[]');
      return list.sort((a, b) => b.date.localeCompare(a.date));
    }
    return new Promise((resolve) => {
      const tx = this.db.transaction('sales', 'readonly');
      const req = tx.objectStore('sales').getAll();
      req.onsuccess = () => {
        const list = req.result || [];
        list.sort((a, b) => b.date.localeCompare(a.date));
        resolve(list);
      };
      req.onerror = () => resolve([]);
    });
  }

  async saveSale(sale) {
    if (!sale.id) sale.id = 'sale_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    if (!sale.invoiceNumber) {
      const d = sale.date.replace(/-/g, '');
      const rand = Math.floor(100 + Math.random() * 900);
      sale.invoiceNumber = `FAC-${d}-${rand}`;
    }
    if (!sale.createdAt) sale.createdAt = new Date().toISOString();
    if (!sale.paymentStatus) sale.paymentStatus = 'paid';
    if (!sale.paymentMethod) sale.paymentMethod = 'especes';

    if (!this.db) {
      const list = await this.getSales();
      const idx = list.findIndex(s => s.id === sale.id);
      if (idx >= 0) list[idx] = sale; else list.push(sale);
      localStorage.setItem('etal_v4_sales', JSON.stringify(list));
      return sale;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('sales', 'readwrite');
      tx.objectStore('sales').put(sale);
      tx.oncomplete = () => resolve(sale);
      tx.onerror = () => reject(tx.error);
    });
  }

  async deleteSale(saleId) {
    if (!this.db) {
      let list = await this.getSales();
      list = list.filter(s => s.id !== saleId);
      localStorage.setItem('etal_v4_sales', JSON.stringify(list));
      return true;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('sales', 'readwrite');
      tx.objectStore('sales').delete(saleId);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  // PARAMÈTRES
  async getSetting(key, defaultValue = null) {
    if (!this.db) {
      const s = JSON.parse(localStorage.getItem('etal_v4_settings') || '{}');
      return s[key] !== undefined ? s[key] : defaultValue;
    }
    return new Promise((resolve) => {
      const tx = this.db.transaction('settings', 'readonly');
      const req = tx.objectStore('settings').get(key);
      req.onsuccess = () => resolve(req.result ? req.result.value : defaultValue);
      req.onerror = () => resolve(defaultValue);
    });
  }

  async setSetting(key, value) {
    if (!this.db) {
      const s = JSON.parse(localStorage.getItem('etal_v4_settings') || '{}');
      s[key] = value;
      localStorage.setItem('etal_v4_settings', JSON.stringify(s));
      return value;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('settings', 'readwrite');
      tx.objectStore('settings').put({ key, value });
      tx.oncomplete = () => resolve(value);
      tx.onerror = () => reject(tx.error);
    });
  }

  async exportFullDatabase() {
    return {
      appName: "L'Étal du Marché",
      version: 4,
      exportedAt: new Date().toISOString(),
      products: await this.getProducts(),
      users: await this.getUsers(),
      sales: await this.getSales()
    };
  }

  async importFullDatabase(data) {
    if (!data || !data.products) throw new Error("Format invalide.");
    for (const p of data.products) await this.saveProduct(p);
    if (data.users) for (const u of data.users) await this.saveUser(u);
    if (data.sales) for (const s of data.sales) await this.saveSale(s);
    return true;
  }

  async resetToDefaults() {
    if (this.db) {
      const tx = this.db.transaction(['products', 'users', 'sales', 'settings'], 'readwrite');
      tx.objectStore('products').clear();
      tx.objectStore('users').clear();
      tx.objectStore('sales').clear();
      tx.objectStore('settings').clear();
      await new Promise(r => tx.oncomplete = r);
    }
    localStorage.clear();
    await this._seedIfEmpty();
  }
}

window.minggolaDB = new MarketDB();
