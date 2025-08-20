import React from 'react';
import './ProductDetails.css';

const ProductDetailsModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>🧾 Product Details</h2>
        <p><strong>Name:</strong> {product.name}</p>
        <p><strong>Price:</strong> ${product.price}</p>
        <p><strong>Calories:</strong> {product.calories} kcal</p>
        <p><strong>Expiry Date:</strong> {product.expiry}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default ProductDetailsModal;
