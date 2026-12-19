
const API_URL = 'http://localhost:3333';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, options);

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const data = await response.json();

  if (data.status === 'ERR') {
    throw new Error(data.message || 'Ошибка API');
  }

  return data;
}

export const api = {
  getCategories: () => request('/categories/all'),

  getCategoryProducts: (id) =>
    request(`/categories/${id}`),

  getProducts: () => request('/products/all'),

  getProduct: async (id) => {
    const data = await request(`/products/${id}`);
    return Array.isArray(data) ? data[0] : data;
  },

  sendOrder: (orderData) =>
    request('/order/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        data: JSON.stringify(orderData),
      }).toString(),
    }),

  sendDiscountRequest: (formData) =>
    request('/sale/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(formData).toString(),
    }),
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return '';

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  return `${API_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
};
