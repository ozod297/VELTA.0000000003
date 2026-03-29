import axios from 'axios';

const STORAGE_KEY = 'pharma-products';
const VIEWS_KEY = 'pharma-views';

const initialProducts = [
  {
    id: 1,
    name: "Indutsit",
    Information: "Indutsit is a broad-spectrum anti-inflammatory medication used to treat chronic pain and inflammatory conditions.",
    Image: "",
    usage: "Take 1 tablet twice daily with food. Do not exceed 2 tablets per day.",
    sideEffects: "Nausea, headache, dizziness, stomach upset. Rarely: allergic reactions, elevated blood pressure.",
    category: "Anti-inflammatory",
    views: 0
  },
  {
    id: 2,
    name: "Tiokta",
    Information: "Tiokta is an antioxidant supplement that supports metabolic function and nerve health.",
    Image: "",
    usage: "Take 1 capsule in the morning on an empty stomach with plenty of water.",
    sideEffects: "Mild gastrointestinal discomfort. In rare cases: skin rash or hypoglycemia.",
    category: "Supplement",
    views: 0
  },
  {
    id: 3,
    name: "Velazin",
    Information: "Velazin is a cardiovascular medication designed to regulate blood pressure and improve circulation.",
    Image: "",
    usage: "Take 1 tablet daily. Best taken at the same time each day.",
    sideEffects: "Fatigue, cold extremities, slow heartbeat. Contact doctor if chest pain occurs.",
    category: "Cardiovascular",
    views: 0
  },
  {
    id: 4,
    name: "Kvenks",
    Information: "Kvenks is an antihistamine used to relieve allergy symptoms, hay fever and urticaria.",
    Image: "",
    usage: "Adults: 1 tablet once daily. Children over 6: half tablet daily.",
    sideEffects: "Drowsiness, dry mouth, blurred vision. Avoid alcohol.",
    category: "Antihistamine",
    views: 0
  },
  {
    id: 5,
    name: "Amaltal",
    Information: "Amaltal is a proton pump inhibitor for the treatment of gastric ulcers and acid reflux disease.",
    Image: "",
    usage: "Take 1 capsule 30 minutes before the first meal of the day.",
    sideEffects: "Headache, diarrhea, abdominal pain, flatulence. Long-term use may affect magnesium levels.",
    category: "Gastric",
    views: 0
  },
  {
    id: 6,
    name: "Salvita",
    Information: "Salvita is a vitamin complex fortified with essential micronutrients for immune system support.",
    Image: "",
    usage: "Take 1 tablet daily with a meal. Do not exceed recommended dose.",
    sideEffects: "Generally well-tolerated. Rare: allergic reactions, mild GI discomfort.",
    category: "Vitamin",
    views: 0
  },
  {
    id: 7,
    name: "Trigamin",
    Information: "Trigamin is a neurotropic agent used in the treatment of peripheral neuropathy and nerve damage.",
    Image: "",
    usage: "Take 1 tablet three times daily. Complete the full course of treatment.",
    sideEffects: "Dizziness, nausea, sweating. Do not stop abruptly without medical advice.",
    category: "Neurological",
    views: 0
  }
];

// Initialize localStorage with initial data if empty
function initStorage() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
  }
}

function getProducts() {
  initStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// Simulate async API
const delay = (ms = 400) => new Promise(res => setTimeout(res, ms));

export const api = {
  async getAllProducts() {
    await delay();
    return { data: getProducts() };
  },

  async getProduct(id) {
    await delay(300);
    const products = getProducts();
    const product = products.find(p => p.id === Number(id));
    if (!product) throw new Error('Product not found');

    // Increment views
    const views = JSON.parse(localStorage.getItem(VIEWS_KEY) || '{}');
    views[id] = (views[id] || 0) + 1;
    localStorage.setItem(VIEWS_KEY, JSON.stringify(views));
    product.views = views[id];

    return { data: product };
  },

  async createProduct(productData) {
    await delay(600);
    const products = getProducts();
    const newProduct = {
      ...productData,
      id: Date.now(),
      views: 0,
      createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    saveProducts(products);
    return { data: newProduct };
  },

  async updateProduct(id, productData) {
    await delay(500);
    const products = getProducts();
    const idx = products.findIndex(p => p.id === Number(id));
    if (idx === -1) throw new Error('Product not found');
    products[idx] = { ...products[idx], ...productData };
    saveProducts(products);
    return { data: products[idx] };
  },

  async deleteProduct(id) {
    await delay(400);
    const products = getProducts();
    const filtered = products.filter(p => p.id !== Number(id));
    saveProducts(filtered);
    return { data: { success: true } };
  },

  async getStats() {
    await delay(300);
    const products = getProducts();
    const views = JSON.parse(localStorage.getItem(VIEWS_KEY) || '{}');
    const mostViewed = products
      .map(p => ({ ...p, views: views[p.id] || 0 }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 3);
    return {
      data: {
        total: products.length,
        mostViewed,
        categories: [...new Set(products.map(p => p.category))].length
      }
    };
  }
};

// Favorites helpers
export const favoritesService = {
  get() {
    return JSON.parse(localStorage.getItem('pharma-favorites') || '[]');
  },
  add(productId) {
    const favs = this.get();
    if (!favs.includes(productId)) {
      favs.push(productId);
      localStorage.setItem('pharma-favorites', JSON.stringify(favs));
    }
  },
  remove(productId) {
    const favs = this.get().filter(id => id !== productId);
    localStorage.setItem('pharma-favorites', JSON.stringify(favs));
  },
  toggle(productId) {
    const favs = this.get();
    if (favs.includes(productId)) {
      this.remove(productId);
      return false;
    } else {
      this.add(productId);
      return true;
    }
  },
  isFavorite(productId) {
    return this.get().includes(productId);
  }
};

// Auth helpers
export const authService = {
  ADMIN_USER: 'admin',
  ADMIN_PASS: 'pharma2024',

  login(username, password) {
    if (username === this.ADMIN_USER && password === this.ADMIN_PASS) {
      const token = btoa(`${username}:${Date.now()}`);
      localStorage.setItem('pharma-auth', token);
      localStorage.setItem('pharma-user', username);
      return true;
    }
    return false;
  },

  logout() {
    localStorage.removeItem('pharma-auth');
    localStorage.removeItem('pharma-user');
  },

  isLoggedIn() {
    return !!localStorage.getItem('pharma-auth');
  },

  getUser() {
    return localStorage.getItem('pharma-user');
  }
};
