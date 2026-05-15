import React, { useState, useEffect } from 'react';
import './Products.scss';

// Импортируем картинки товаров
import product1 from '../../assets/img/product1.png';
import product2 from '../../assets/img/product2.png';
import product3 from '../../assets/img/product3.png';
import product4 from '../../assets/img/product4.png';
import product5 from '../../assets/img/product5.png';
import product6 from '../../assets/img/product6.png';
import product7 from '../../assets/img/product7.png';
import product8 from '../../assets/img/product8.png';

// Импортируем иконки
import star from '../../assets/img/star.svg';
import heart from '../../assets/img/heart.svg';

// Данные товаров
export const productsData = [
  { id: 1, title: 'Dry Food', price: 18.00, rating: '4.0', img: product1, featured: true },
  { id: 2, title: 'Canned Dog Food', price: 8.00, rating: '4.0', img: product2, badge: 'New' },
  { id: 3, title: 'Treats For Cats', price: 5.00, rating: '5.0', img: product3 },
  { id: 4, title: 'Pate For Dogs', price: 7.00, rating: '5.0', img: product4, badge: 'Sold' },
  { id: 5, title: 'Dry Cat Food', price: 10.00, rating: '3.0', img: product5 },
  { id: 6, title: 'Food For Parrots', price: 12.00, rating: '5.0', img: product6 },
  { id: 7, title: 'Canned Dog Food', price: 15.00, rating: '4.5', img: product7, badge: 'Sale' },
  { id: 8, title: 'Candy For Cats', price: 3.00, rating: '5.0', img: product8 },
];

// Функция добавления в корзину
const addToCart = (product) => {
  const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = existingCart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.count += 1;
    existingItem.priceTotal = existingItem.count * product.price;
  } else {
    existingCart.push({ ...product, count: 1, priceTotal: product.price });
  }
  
  localStorage.setItem('cart', JSON.stringify(existingCart));
  alert('Товар добавлен в корзину!');
};

// Компонент карточки товара
const ProductCard = ({ item, wishlist, onToggleWishlist }) => {
  const isInWishlist = wishlist.some(w => w.id === item.id);

  const handleWishlistClick = () => {
    onToggleWishlist(item);
  };

  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        {item.badge && (
          <span className={`badge badge--${item.badge.toLowerCase()}`}>
            {item.badge}
          </span>
        )}
        <img src={item.img} alt={item.title} />
      </div>
      
      <div className="product-card__info">
        <h3 className="product-card__title">{item.title}</h3>
        <div className="product-card__rating">
          <img src={star} alt="star" />
          <span>{item.rating}</span>
        </div>
        <p className="product-card__price">${item.price.toFixed(2)}</p>
      </div>

      <div className="product-card__actions">
        <button className={`add-to-cart ${item.featured ? 'btn-filled' : ''}`} onClick={() => addToCart(item)}>
          ADD TO CART
        </button>
        <button 
          className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
          onClick={handleWishlistClick}
          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <img src={heart} alt="heart" />
        </button>
      </div>
    </div>
  );
};

// Основной компонент Products
const Products = ({ filterText = '' }) => {
  // Состояние избранного с загрузкой из localStorage
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Сохраняем wishlist при изменении
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Функция добавления/удаления из избранного
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        // Удаляем из избранного
        return prev.filter(item => item.id !== product.id);
      } else {
        // Добавляем в избранное
        return [...prev, product];
      }
    });
  };

  // Фильтрация товаров по поиску
  const filteredProducts = productsData.filter(product => {
    return product.title.toLowerCase().includes(filterText.toLowerCase());
  });

  return (
    <section className="products">
      <div className="container">
        
        {/* Заголовок секции */}
        <div className="products__header">
          <div className="products__header-left">
            <h2 className="products__title">Products</h2>
            <div className="products__tabs">
              <button className="tab active">ALL</button>
              <button className="tab">CAT</button>
              <button className="tab">DOG</button>
              <button className="tab">BIRD</button>
            </div>
          </div>
          <button className="shop-all-btn">
            SHOP ALL 
            <span>→</span>
          </button>
        </div>

        {/* Сетка товаров */}
        <div className="products__grid">
          {filteredProducts.map((item) => (
            <ProductCard 
              key={item.id} 
              item={item} 
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Products;