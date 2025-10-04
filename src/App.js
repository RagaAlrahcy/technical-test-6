// src/App.js
import React, { useEffect, useState } from 'react';

const GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql';

// ... (QUERY & MUTATION sama seperti sebelumnya)

function useGraphQLQuery(query, variables = {}, endpoint = GRAPHQL_ENDPOINT) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables }),
      });
      const json = await res.json();
      setData(json.data);
      if (json.errors) setError(json.errors);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, refetch: fetchData };
}

function useGraphQLMutation(mutation, endpoint = GRAPHQL_ENDPOINT) {
  const [loading, setLoading] = useState(false);
  const mutate = async (variables = {}) => {
    setLoading(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: mutation, variables }),
      });
      return await res.json();
    } finally {
      setLoading(false);
    }
  };
  return { mutate, loading };
}

export default function App() {
  const { data, loading, error, refetch } = useGraphQLQuery(`
    query {
      getAllProducts { id name category price description }
    }
  `);
  const { mutate: addProduct } = useGraphQLMutation(`
    mutation ($name: String!, $category: String!, $price: Float, $description: String) {
      addProduct(name: $name, category: $category, price: $price, description: $description) {
        id name category price description
      }
    }
  `);

  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addProduct({
      name: form.name,
      category: form.category,
      price: parseFloat(form.price),
      description: form.description,
    });
    setForm({ name: '', category: '', price: '', description: '' });
    refetch();
  };

  return (
    <div className="container my-4">
      <h1 className="mb-4 text-center">📦 Catalog Service</h1>

      {/* Form Tambah Produk */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white">Tambah Produk</div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Nama Produk"
                className="form-control"
                required
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Kategori"
                className="form-control"
                required
              />
            </div>
            <div className="col-md-6">
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="Harga"
                className="form-control"
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Deskripsi"
                className="form-control"
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-success">
                Tambah Produk
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Daftar Produk */}
      <div className="card shadow-sm">
        <div className="card-header bg-secondary text-white d-flex justify-content-between">
          <span>Daftar Produk</span>
          <button className="btn btn-light btn-sm" onClick={refetch}>
            Refresh
          </button>
        </div>
        <div className="card-body">
          {loading && <p>Loading...</p>}
          {error && (
            <p className="text-danger">Error: {JSON.stringify(error)}</p>
          )}
          {data && (
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th>Deskripsi</th>
                </tr>
              </thead>
              <tbody>
                {data.getAllProducts.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">
                      Tidak ada produk
                    </td>
                  </tr>
                )}
                {data.getAllProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>Rp {p.price?.toLocaleString('id-ID')}</td>
                    <td>{p.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
