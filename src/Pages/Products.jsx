// src/components/Products.jsx
import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import axios from "axios";

// Make sure the root used in index.html matches this selector:
Modal.setAppElement("#root");

/*
  CHANGE THIS to your backend URL:
  Example: "https://localhost:7254/api/products" or "http://localhost:5049/api/products"
*/
const API_URL = "http://localhost:5049/api/products";

const modalStyle = {
  content: {
    width: "90%",
    maxWidth: "500px",
    margin: "auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // form fields - use same case as your React UI; mapping handled on submit
  const [formData, setFormData] = useState({
    id: null,
    Product_Name: "",
    Categories: "",
    Price: "",
  });

  // Fetch products from backend
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to fetch products. Check backend and CORS.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  // open modal for new product
  const openAddModal = () => {
    setFormData({ id: null, Product_Name: "", Categories: "", Price: "" });
    setIsModalOpen(true);
  };

  // open modal for editing product
  const openEditModal = (product) => {
    // map backend fields to form fields if necessary
    setFormData({
      id: product.id,
      Product_Name: product.productName ?? product.Product_Name ?? "",
      Categories: product.categorie ?? product.Categories ?? "",
      Price: product.price ?? product.Price ?? "",
    });
    setIsModalOpen(true);
  };

  // submit form (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    // prepare payload to match backend model
    const payload = {
      productName: formData.Product_Name,
      categorie: formData.Categories,
      price: parseFloat(formData.Price),
    };

    try {
      if (formData.id == null) {
        // create
        await axios.post(API_URL, payload);
      } else {
        // update
        await axios.put(`${API_URL}/${formData.id}`, { id: formData.id, ...payload });
      }
      await fetchProducts();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Save error:", err);
      setError("Failed to save product. See console for details.");
    } finally {
      setSaving(false);
    }
  };

  // delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    setError(null);
    try {
      await axios.delete(`${API_URL}/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
      setError("Failed to delete product. See console for details.");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>Products Page</h1>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button
          onClick={openAddModal}
          style={{
            marginBottom: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#007BFF",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Product
        </button>

        <button
          onClick={fetchProducts}
          style={{
            marginBottom: "1rem",
            padding: "0.4rem 0.8rem",
            backgroundColor: "#6c757d",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Refresh
        </button>
      </div>

      {error && (
        <div style={{ color: "red", marginBottom: "1rem" }}>
          {error}
        </div>
      )}

      {loading ? (
        <div>Loading...</div>
      ) : products.length === 0 ? (
        <div>No products found.</div>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "1rem",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#007BFF", color: "#fff" }}>
              <th style={{ padding: "0.5rem", textAlign: "left" }}>ID</th>
              <th style={{ padding: "0.5rem", textAlign: "left" }}>Product Name</th>
              <th style={{ padding: "0.5rem", textAlign: "left" }}>Categories</th>
              <th style={{ padding: "0.5rem", textAlign: "left" }}>Price</th>
              <th style={{ padding: "0.5rem", textAlign: "left" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} style={{ borderBottom: "1px solid #ccc" }}>
                <td style={{ padding: "0.5rem" }}>{product.id}</td>
                <td style={{ padding: "0.5rem" }}>{product.productName ?? product.Product_Name}</td>
                <td style={{ padding: "0.5rem" }}>{product.categorie ?? product.Categories}</td>
                <td style={{ padding: "0.5rem" }}>{product.price ?? product.Price}</td>
                <td style={{ padding: "0.5rem" }}>
                  <button
                    onClick={() => openEditModal(product)}
                    style={{
                      marginRight: "0.5rem",
                      padding: "0.3rem 0.5rem",
                      backgroundColor: "#ffc107",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    style={{
                      padding: "0.3rem 0.5rem",
                      backgroundColor: "#dc3545",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal isOpen={isModalOpen} onRequestClose={() => setIsModalOpen(false)} style={modalStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
          {formData.id ? "Update Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label>Product Name:</label>
            <input
              type="text"
              name="Product_Name"
              value={formData.Product_Name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                marginTop: "0.5rem",
                border: "1px solid #ccc",
                borderRadius: "5px",
              }}
            />
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label>Categories:</label>
            <select
              name="Categories"
              value={formData.Categories}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                marginTop: "0.5rem",
                border: "1px solid #ccc",
                borderRadius: "5px",
              }}
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Books">Books</option>
            </select>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label>Price:</label>
            <input
              type="number"
              step="0.01"
              name="Price"
              value={formData.Price}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                marginTop: "0.5rem",
                border: "1px solid #ccc",
                borderRadius: "5px",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            style={{
              width: "100%",
              padding: "0.5rem",
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {saving ? "Saving..." : formData.id ? "Update" : "Add"}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Products;
