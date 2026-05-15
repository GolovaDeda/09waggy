import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Favorite.scss';
import heartIcon from '../../assets/img/heart.svg';

const Favorite = () => {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Удаление из избранного
  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter(item => item.id !== id));
  };

  // Очистить всё избранное
  const clearWishlist = () => {
    setWishlist([]);
  };

  // Сохраняем при изменении
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Форматирование цены
  const formatPrice = (price) => {
    return price; // или используйте ваш форматтер
  };

  if (wishlist.length === 0) {
    return (
      <section className="favorite-empty">
        <div className="container">
          <div className="favorite-empty__content">
            <img src={heartIcon} alt="Empty wishlist" className="favorite-empty__icon" />
            <h2 className="favorite-empty__heading">Your Wishlist Is Empty</h2>
            <p className="favorite-empty__text">
              Add some products you love to your wishlist
            </p>
            <Link to="/" className="favorite-empty__link">
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="favorite">
      <div className="container">
        <div className="favorite__header">
          <h1 className="favorite__title">favorites</h1>
          <button className="favorite__clear-btn" onClick={clearWishlist}>
            CLEAR ALL
          </button>
        </div>

        <div className="favorite__grid">
          {wishlist.map((item) => (
            <div key={item.id} className="favorite__card">
              <button 
                className="favorite__remove-btn"
                onClick={() => removeFromWishlist(item.id)}
              >
                ×
              </button>
              
              <div className="favorite__card-image">
                <img src={item.img} alt={item.title} />
              </div>
              
              <div className="favorite__card-info">
                <h3 className="favorite__card-title">{item.title}</h3>
                <div className="favorite__card-rating">
                  <img src={item.star || heartIcon} alt="star" />
                  <span>{item.rating}</span>
                </div>
                <p className="favorite__card-price">{formatPrice(item.price)}</p>
                <button className="favorite__add-to-cart-btn">
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Favorite;