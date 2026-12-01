import { useState, useEffect } from 'react';
import MultilingualVoiceDescription from '../components/MultilingualVoiceDescription';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const LANGUAGES = [
  'English',
  'Telugu',
  'Hindi',
  'Tamil',
  'Kannada',
  'Marathi',
  'Urdu',
  'Bengali',
];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form states for adding a new product
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Language state for voice input
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const [language, setLanguage] = useState(storedUser?.language || 'Telugu');

  const token = localStorage.getItem('token');
  const isSellerOrAdmin =
    storedUser?.role === 'SELLER' || storedUser?.role === 'ADMIN';

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/products`);
      if (!res.ok) throw new Error('Failed to load products');
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      setError(err.message || 'Could not fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!title.trim() || !price) return;

    try {
      setSubmitting(true);
      setError('');
      const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          name: title,
          title,
          price: Number(price),
          category: category || 'General',
          description,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to add product');
      }

      setTitle('');
      setPrice('');
      setCategory('');
      setDescription('');
      await fetchProducts();
    } catch (err) {
      setError(err.message || 'Error creating product');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <h1 style={{ fontSize: '26px', fontWeight: 700, margin: 0 }}>
          Local2Global Marketplace
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label htmlFor="voice-lang" style={{ fontSize: '14px', fontWeight: 500 }}>
            Voice Language:
          </label>
          <select
            id="voice-lang"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              padding: '6px 10px',
              borderRadius: '6px',
              border: '1px solid #d1d5db',
            }}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div
          style={{
            padding: '12px',
            marginBottom: '16px',
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            borderRadius: '8px',
          }}
        >
          {error}
        </div>
      )}

      {/* Seller Add Product Form with Multilingual Voice Description */}
      {isSellerOrAdmin && (
        <form
          onSubmit={handleAddProduct}
          style={{
            backgroundColor: '#f9fafb',
            padding: '20px',
            borderRadius: '12px',
            border: '1px solid #e5e7eb',
            marginBottom: '32px',
          }}
        >
          <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
            Add New Product
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <input
              type="text"
              placeholder="Product Name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
              }}
            />
            <input
              type="number"
              placeholder="Price (₹)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              min="1"
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
              }}
            />
            <input
              type="text"
              placeholder="Category (e.g., Pickles, Handloom)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <MultilingualVoiceDescription
              value={description}
              onChange={setDescription}
              selectedLanguage={language}
              placeholder="Tap the mic to speak your product description..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{
              backgroundColor: '#4f46e5',
              color: '#ffffff',
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: 600,
              cursor: submitting ? 'not-allowed' : 'pointer',
            }}
          >
            {submitting ? 'Adding Product...' : 'Publish Product'}
          </button>
        </form>
      )}

      {/* Product Grid */}
      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p style={{ color: '#6b7280' }}>No products available yet.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {products.map((item) => (
            <div
              key={item.id || item._id}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                padding: '16px',
                backgroundColor: '#ffffff',
              }}
            >
              <span
                style={{
                  fontSize: '12px',
                  color: '#4f46e5',
                  fontWeight: 600,
                }}
              >
                {item.category || 'Local Goods'}
              </span>
              <h3 style={{ fontSize: '18px', margin: '6px 0' }}>
                {item.title || item.name}
              </h3>
              <p style={{ color: '#4b5563', fontSize: '14px', marginBottom: '12px' }}>
                {item.description}
              </p>
              <div style={{ fontWeight: 700, fontSize: '16px' }}>
                ₹{item.price}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
