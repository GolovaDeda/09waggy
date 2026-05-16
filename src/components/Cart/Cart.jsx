import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Cart.scss';
import formatPrice from '../../utils/data.js'; 
import cartIcon from '../../assets/img/cart.png';


const Cart = () => {
 
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [selectedProducts, setSelectedProducts] = useState([]);

 
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  

  
  const deleteProduct = (id) => {
    setCart((prevCart) => prevCart.filter((product) => product.id !== id));
  };


  const deleteSelectedProducts = () => {
    setCart((prevCart) => prevCart.filter((product) => !selectedProducts.includes(product.id)));
    setSelectedProducts([]);
  };

 
  const deleteAllProducts = () => {
    setCart([]);
    setSelectedProducts([]);
  };

 
  const increaseCount = (id) => {
    setCart((prevCart) =>
      prevCart.map((product) =>
        product.id === id && product.count < 100
          ? { ...product, count: product.count + 1, priceTotal: (product.count + 1) * product.price }
          : product
      )
    );
  };


  const decreaseCount = (id) => {
    setCart((prevCart) =>
      prevCart.map((product) =>
        product.id === id && product.count > 1
          ? { ...product, count: product.count - 1, priceTotal: (product.count - 1) * product.price }
          : product
      )
    );
  };


  const changeCount = (id, value) => {
    const newCount = Math.max(1, Math.min(100, parseInt(value) || 1));
    setCart((prevCart) =>
      prevCart.map((product) =>
        product.id === id
          ? { ...product, count: newCount, priceTotal: newCount * product.price }
          : product
      )
    );
  };

 
  const toggleSelection = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  
  const toggleSelectAll = () => {
    if (selectedProducts.length === cart.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(cart.map((product) => product.id));
    }
  };


  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
  };

 
  const totalPrice = cart.reduce((sum, product) => sum + product.priceTotal, 0);
  const totalCount = cart.reduce((sum, product) => sum + product.count, 0);

  
  if (cart.length === 0) {
    
  }

 
  return (
    <section className="cart">
      <div className="container cart_container">
        {/* Шапка корзины */}
        <div className="cart__header">
          <h1 className="cart__title">Cart</h1>
          <div className="cart__actions">
            <button className="cart__btn" onClick={deleteSelectedProducts} disabled={selectedProducts.length === 0}>
              DELETE SELECTED ONES
            </button>
            <button className="cart__btn" onClick={deleteAllProducts}>
              DELETE ALL PRODUCTS
            </button>
          </div>
        </div>

  
        <div className="cart__table-wrapper cart">
          <div className="cart__table">
            
            <div>
              {cart.map((product) => (
                <div key={product.id} className="cart__row">
                  <div className="cart__td">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => toggleSelection(product.id)}
                      className="cart__checkbox"
                    />
                  </div>
                  <div className="cart__td cart__product">
                    <img src={product.img} alt={product.title} className="cart__product-img" />
                   
                  </div>
                   <span className="cart__product-title">{product.title}</span>
                  <div className="cart__td">{formatPrice(product.price)} </div>
                  <div className="cart__td">
                    <div className="cart__count">
                      <button className="cart__count-btn" onClick={() => decreaseCount(product.id)} disabled={product.count <= 1}>-</button>
                      <input
                        type="number"
                        value={product.count}
                        onChange={(e) => changeCount(product.id, e.target.value)}
                        min="1"
                        max="100"
                        className="cart__count-input"
                      />
                      <button className="cart__count-btn" onClick={() => increaseCount(product.id)} disabled={product.count >= 100}>+</button>
                    </div>
                  </div>
                  
                  <div className="cart__td">
                    <button className="cart__delete-btn" onClick={() => deleteProduct(product.id)}></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

       
        <div className="cart__footer">
          <div className="cart__summary">
            <span className="cart__summary-text">Total:</span>
            <span className="cart__summary-count">{totalCount} items</span>
          
          </div>
          <button className="cart__checkout-btn">CHECKOUT</button>
        </div>
      </div>
    </section>
  );
};

export default Cart;