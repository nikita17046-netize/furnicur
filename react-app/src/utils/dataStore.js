import { defaultProducts } from '../data/defaultProducts';

const KEYS = {
  PRODUCTS: 'rannade_products',
  ORDERS: 'rannade_orders',
  ACCOUNTS: 'rannade_accounts',
  CATEGORIES: 'rannade_categories',
  CONTACT_MESSAGES: 'rannade_contact_messages',
  FAQS: 'rannade_faqs',
  QUESTIONS: 'rannade_questions',
  REVIEWS: 'rannade_reviews',
};

export const notifyStoreUpdate = () => {
  window.dispatchEvent(new Event('rannade-data-update'));
};

export const getAdminProducts = () => {
  try {
    const saved = localStorage.getItem(KEYS.PRODUCTS);
    let parsedProducts = saved ? JSON.parse(saved) : defaultProducts;
    
    // Force update to get the new categories if old surfaces category is present for marble
    if (parsedProducts.length !== 16 || parsedProducts.some(p => p.id === 4 && p.category === 'surfaces')) {
      parsedProducts = defaultProducts;
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(defaultProducts));
    }
    
    // Ensure existing products have createdAt (retroactive fix - set to 30 days ago)
    let needsSave = false;
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    parsedProducts = parsedProducts.map((p, index) => {
      if (!p.createdAt) {
        needsSave = true;
        return { ...p, createdAt: thirtyDaysAgo + index * 1000 };
      }
      return p;
    });

    if (needsSave || !saved) {
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(parsedProducts));
    }
    
    return parsedProducts;
  } catch {
    return defaultProducts;
  }
};

export const getProducts = () => {
  const adminProducts = getAdminProducts();
  return adminProducts.map(p => {
    if (p.offer && p.offer.isActive === false) {
      const { offer, ...rest } = p;
      return rest;
    }
    return p;
  });
};

export const saveProducts = (products) => {
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  notifyStoreUpdate();
};

export const getOrders = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
  } catch {
    return [];
  }
};

export const saveOrders = (orders) => {
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  notifyStoreUpdate();
};

export const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.ACCOUNTS) || '[]');
  } catch {
    return [];
  }
};

export const saveUsers = (users) => {
  localStorage.setItem(KEYS.ACCOUNTS, JSON.stringify(users));
  notifyStoreUpdate();
};

export const getCategories = () => {
  const defaultCats = [
    { id: 'furniture', label: 'Furniture' },
    { id: 'surfaces', label: 'Surfaces' },
    { id: 'tiles', label: 'Tiles' },
    { id: 'marble', label: 'Marble & Granite' },
    { id: 'decor', label: 'Decor' },
    { id: 'bath', label: 'Bath & Sanitary' }
  ];
  try {
    const saved = localStorage.getItem(KEYS.CATEGORIES);
    let parsed = saved ? JSON.parse(saved) : defaultCats;
    if (!parsed.find(c => c.id === 'tiles')) {
      parsed = defaultCats;
      localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return defaultCats;
  }
};

export const saveCategories = (categories) => {
  localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(categories));
  notifyStoreUpdate();
};

export const getContactMessages = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.CONTACT_MESSAGES) || '[]');
  } catch {
    return [];
  }
};

export const saveContactMessages = (messages) => {
  localStorage.setItem(KEYS.CONTACT_MESSAGES, JSON.stringify(messages));
  notifyStoreUpdate();
};

export const getFAQs = () => {
  try {
    const saved = localStorage.getItem(KEYS.FAQS);
    if (saved) return JSON.parse(saved);
    const { defaultFAQs } = require('../data/faqsData');
    return defaultFAQs;
  } catch {
    return [];
  }
};

export const saveFAQs = (faqs) => {
  localStorage.setItem(KEYS.FAQS, JSON.stringify(faqs));
  notifyStoreUpdate();
};

export const getQuestions = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.QUESTIONS) || '[]');
  } catch {
    return [];
  }
};

export const saveQuestions = (questions) => {
  localStorage.setItem(KEYS.QUESTIONS, JSON.stringify(questions));
  notifyStoreUpdate();
};

export const createOrder = ({ user, cart, shipping = {} }) => {
  const items = cart.map((item) => ({
    productId: item.id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    image: item.image,
  }));

  const amount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qty = items.reduce((sum, item) => sum + item.quantity, 0);

  const order = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    userId: user.id,
    customer: user.name,
    email: user.email,
    phone: user.phone || '',
    items,
    product: items.map((item) => `${item.name} (x${item.quantity})`).join(', '),
    amount,
    qty,
    status: 'Pending',
    date: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    createdAt: Date.now(),
    shipping,
  };

  saveOrders([order, ...getOrders()]);
  return order;
};

export const updateOrderStatus = (orderId, status) => {
  const orders = getOrders().map((order) =>
    order.id === orderId ? { ...order, status } : order
  );
  saveOrders(orders);
  return orders;
};

export const updateOrder = (orderId, updated) => {
  const orders = getOrders().map((order) =>
    order.id === orderId ? { ...order, ...updated } : order
  );
  saveOrders(orders);
  return orders.find(o => o.id === orderId);
};

export const getOrdersByUser = (userId) =>
  getOrders().filter((order) => order.userId === userId);

export const getTotalRevenue = () =>
  getOrders()
    .filter((order) => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.amount, 0);

export const getProductSalesMap = () => {
  const salesMap = {};
  const orders = getOrders().filter((order) => order.status !== 'Cancelled');
  orders.forEach(order => {
    order.items.forEach(item => {
      if (!salesMap[item.productId]) salesMap[item.productId] = 0;
      salesMap[item.productId] += item.quantity;
    });
  });
  return salesMap;
};

export const getOrderStatusCounts = (orders = getOrders()) => {
  const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  return statuses.reduce((acc, status) => {
    acc[status] = orders.filter((order) => order.status === status).length;
    return acc;
  }, {});
};

export const getReviews = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.REVIEWS) || '[]');
  } catch {
    return [];
  }
};

export const saveReviews = (reviews) => {
  localStorage.setItem(KEYS.REVIEWS, JSON.stringify(reviews));
  notifyStoreUpdate();
};

export const addReview = ({ userId, customer, rating, comment }) => {
  const reviews = getReviews();
  const review = {
    id: `REV-${Date.now().toString().slice(-6)}`,
    userId,
    customer,
    rating,
    comment,
    date: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    createdAt: Date.now(),
  };
  saveReviews([review, ...reviews]);
  return review;
};

export const deleteReview = (reviewId) => {
  const reviews = getReviews().filter((r) => r.id !== reviewId);
  saveReviews(reviews);
};
