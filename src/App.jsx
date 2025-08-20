// import { useState } from 'react';
// import GameCanvas from './components/GameCanvas';
// import ProductList from './components/ProductList';
// import NpcQuizDialog from './components/NpcDialog';

// function App() {
//   const [productListVisible, setProductListVisible] = useState(false);
//   const [showDialog, setShowDialog] = useState(false);
//   const [couponUnlocked, setCouponUnlocked] = useState(false);

//   const handleCorrectAnswer = () => {
//     setCouponUnlocked(true);
//   };

//   return (
//     <div className="App">
//       <h1>🛒 Pixel Walmart Adventure</h1>

//       {couponUnlocked && <p>🎁 Coupon Unlocked: <strong>SAVE20</strong></p>}

//       <GameCanvas
//         onShowProductList={() => setProductListVisible(true)}
//         onNpcDialogChange={(visible) => setShowDialog(visible)}
//       />

//       <ProductList
//         visible={productListVisible}
//         onClose={() => setProductListVisible(false)}
//       />

//       {showDialog && (
//         <NpcQuizDialog
//           onClose={() => setShowDialog(false)}
//           onCorrect={handleCorrectAnswer}
//         />
//       )}
//     </div>
//   );
// }

// export default App;
// import './App.css';
// import { useState } from 'react';
// import GameCanvas from './components/GameCanvas';
// import ProductList from './components/ProductList';
// import NpcQuizDialog from './components/NpcDialog';
// import dairyData from './products/dairy.json'; // ✅ Adjust the path as needed

// function App() {
//   const [productListVisible, setProductListVisible] = useState(false);
//   const [showDialog, setShowDialog] = useState(false);
//   const [cart, setCart] = useState([]);

//   const handleAddToCart = (product) => {
//     setCart((prev) => [...prev, product]);
//     alert(`🛒 Added ${product.name} to cart!`);
//   };

//   return (
//     <div className="App">
//       <h1>🛒 Pixel Walmart Adventure</h1>

//       <GameCanvas
//         onShowProductList={() => setProductListVisible(true)}
//         onNpcDialogChange={setShowDialog}
//       />

//       <ProductList
//         visible={productListVisible}
//         onClose={() => setProductListVisible(false)}
//         onAddToCart={handleAddToCart}
//         products={dairyData.dairy} // ✅ Pass only dairy products
//       />

//       {showDialog && (
//         <NpcQuizDialog
//           onClose={() => setShowDialog(false)}
//           onCorrect={() => alert("🎉 You've earned a coupon!")}
//         />
//       )}

//       <div className="cart-display">
//         <h3>🛍️ Cart: {cart.length} item(s)</h3>
//         <ul>
//           {cart.map((item, index) => (
            
//             <li key={index}>{item.name} - ${item.price}</li>
//           ))}
//         </ul>
//         <p><strong>Total:</strong>${cart.reduce((sum,item)=>sum+item.price,0)}</p>
//       </div>
//     </div>
//   );
// }

// export default App;
import './App.css';
import { useState } from 'react';
import GameCanvas from './components/GameCanvas';
import ProductList from './components/ProductList';
import NpcQuizDialog from './components/NpcDialog';
import dairyData from './products/dairy.json';
import Dashboard from './components/Dashboard'; // ✅ Import the Dashboard component

function App() {
  const [currentPage, setCurrentPage] = useState('home'); // ⬅️ 'home', 'game', 'settings', 'dashboard'
  const [productListVisible, setProductListVisible] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert(`🛒 Added ${product.name} to cart!`);
  };

  const renderHomePage = () => (
    <div className="home-screen">
      <h1>🏪 Pixel Walmart Adventure</h1>
      <button onClick={() => setCurrentPage('game')}>▶️ Start</button>
      <button onClick={() => setCurrentPage('settings')}>⚙️ Settings</button>
      <button onClick={() => setCurrentPage('dashboard')}>📊 Dashboard</button>
    </div>
  );

  const renderGamePage = () => (
    <>
      <GameCanvas
        onShowProductList={() => setProductListVisible(true)}
        onNpcDialogChange={setShowDialog}
      />

      <ProductList
        visible={productListVisible}
        onClose={() => setProductListVisible(false)}
        onAddToCart={handleAddToCart}
        products={dairyData.dairy}
      />

      {showDialog && (
        <NpcQuizDialog
          onClose={() => setShowDialog(false)}
          onCorrect={() => alert("🎉 You've earned a coupon!")}
        />
      )}

      <div className="cart-display">
        <h3>🛍️ Cart: {cart.length} item(s)</h3>
        <ul>
          {cart.map((item, index) => (
            <li key={index}>{item.name} - ${item.price}</li>
          ))}
        </ul>
        <p><strong>Total:</strong> ${cart.reduce((sum, item) => sum + item.price, 0)}</p>
      </div>
    </>
  );

  return (
    <div className="App">
      {currentPage === 'home' && renderHomePage()}
      {currentPage === 'game' && renderGamePage()}

      {/* Future pages like settings/dashboard can go here */}
      {currentPage === 'settings' && <p>🔧 Settings Page (Coming soon...)</p>}
      {currentPage === 'dashboard' && <Dashboard/>}
    </div>
  );
}

export default App;
