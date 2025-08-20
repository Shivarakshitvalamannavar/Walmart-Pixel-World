// import React from 'react';
// import './ProductList.css';
// import dairyData from '../products/dairy.json'; // ⬅️ Import product data directly

// const ProductList = ({ visible, onClose }) => {
//   if (!visible) return null;

//   // Flatten the product data once here
//   const products = Object.entries(dairyData).flatMap(([type, items]) =>
//     items.map((item) => ({ ...item, type }))
//   );

//   return (
//     <div className="product-list-overlay">
//       <div className="product-list-modal">
//         <h2>Available Products</h2>
//         <ul>
//           {products.map((product, idx) => (
//             <li key={idx}>
//               <strong>{product.type}</strong>: {product.name} — ${product.price}
//             </li>
//           ))}
//         </ul>
//         <button onClick={onClose}>Close</button>
//       </div>
//     </div>
//   );
// };

// export default ProductList;
// import React from 'react';
// import './ProductList.css';

// const ProductList = ({ visible, onClose, onAddToCart, products = [] }) => {
//   if (!visible) return null;

//   return (
//     <div className="product-list">
//       <h2>🧺 Available Dairy Products</h2>
//       <ul>
//         {products.map((product, index) => (
//           <li key={index}>
//             <strong>{product.name}</strong> - ${product.price}
//             <button onClick={() => onAddToCart(product)}>Add to Cart</button>
//             {/* //<button onClick={}>View More Info</button> */}
//           </li>
//         ))}
//       </ul>
//       <button onClick={onClose}>Close</button>
//     </div>
//   );
// };

// export default ProductList;
import React, { useState } from 'react';
import './ProductList.css';
import ProductDetailsModal from './ProductDetails.jsx'; // Import the modal component

const ProductList = ({ visible, onClose, onAddToCart, products = [] }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (!visible) return null;

  return (
    <div className="product-list">
      <h2>🧺 Available Dairy Products</h2>
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            <strong>{product.name}</strong> - ${product.price}
            <button onClick={() => onAddToCart(product)}>Add to Cart</button>
            <button onClick={() => setSelectedProduct(product)}>View More Info</button>
          </li>
        ))}
      </ul>
      <button onClick={onClose}>Close</button>

      {/* Modal for product details */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default ProductList;
