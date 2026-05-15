import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Cart.scss';
import formatPrice from '../../utils/data.js'; // Импортируем форматтер
import cartIcon from '../../assets/img/cart.png';

// Компонент корзины
const Cart = () => {
  // Состояние корзины (загружаем из localStorage или пустой массив)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [selectedProducts, setSelectedProducts] = useState([]);

  // Сохраняем корзину в localStorage при любом изменении
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // --- Функции управления корзиной ---

  // Удаление одного товара
  const deleteProduct = (id) => {
    setCart((prevCart) => prevCart.filter((product) => product.id !== id));
  };

  // Удаление выбранных товаров
  const deleteSelectedProducts = () => {
    setCart((prevCart) => prevCart.filter((product) => !selectedProducts.includes(product.id)));
    setSelectedProducts([]);
  };

  // Удаление всех товаров
  const deleteAllProducts = () => {
    setCart([]);
    setSelectedProducts([]);
  };

  // Увеличение количества
  const increaseCount = (id) => {
    setCart((prevCart) =>
      prevCart.map((product) =>
        product.id === id && product.count < 100
          ? { ...product, count: product.count + 1, priceTotal: (product.count + 1) * product.price }
          : product
      )
    );
  };

  // Уменьшение количества
  const decreaseCount = (id) => {
    setCart((prevCart) =>
      prevCart.map((product) =>
        product.id === id && product.count > 1
          ? { ...product, count: product.count - 1, priceTotal: (product.count - 1) * product.price }
          : product
      )
    );
  };

  // Ручное изменение количества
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

  // Выбор/снятие выбора товара (чекбокс)
  const toggleSelection = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  // Выбрать все
  const toggleSelectAll = () => {
    if (selectedProducts.length === cart.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(cart.map((product) => product.id));
    }
  };

  // Форматирование цены (например, 1000 -> 1 000 ₽)
  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
  };

  // Подсчет итогов
  const totalPrice = cart.reduce((sum, product) => sum + product.priceTotal, 0);
  const totalCount = cart.reduce((sum, product) => sum + product.count, 0);

  // --- Рендер: Если корзина пуста ---
  if (cart.length === 0) {
    
  }

  // --- Рендер: Если в корзине есть товары ---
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

        {/* Таблица товаров */}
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
                  {/* <div className="cart__td cart__total">{formatPrice(product.priceTotal)}</div> */}
                  <div className="cart__td">
                    <button className="cart__delete-btn" onClick={() => deleteProduct(product.id)}></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Итого */}
        <div className="cart__footer">
          <div className="cart__summary">
            <span className="cart__summary-text">Total:</span>
            <span className="cart__summary-count">{totalCount} items</span>
            {/* <span className="cart__summary-price">{formatPrice(totalPrice)}</span> */}
          </div>
          <button className="cart__checkout-btn">CHECKOUT</button>
        </div>
      </div>
    </section>
  );
};

export default Cart;