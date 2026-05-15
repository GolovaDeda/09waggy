import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.scss';

// Импортируем картинки и иконки из папки assets/img
import logo from '../../assets/img/logo.svg';
import loupe from '../../assets/img/loupe.svg';
import account from '../../assets/img/account.svg';
import heart from '../../assets/img/heart.svg';
import cart from '../../assets/img/cart.svg';

const Header = ({ onSearch }) => {
  const [searchText, setSearchText] = useState('');
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  // Загружаем количество товаров в корзине и избранном при монтировании
  useEffect(() => {
    // Загрузка корзины
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsCount = savedCart.reduce((total, item) => total + item.count, 0);
    setCartCount(cartItemsCount);

    // Загрузка избранного
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlistCount(savedWishlist.length);
  }, []);

  // Функция для обновления счетчиков (можно вызывать при изменениях)
  const updateCounts = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsCount = savedCart.reduce((total, item) => total + item.count, 0);
    setCartCount(cartItemsCount);

    const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlistCount(savedWishlist.length);
  };

  // Слушаем изменения в localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      updateCounts();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    // Передаем текст поиска в родительский компонент
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <header className="header">
      <div className="container">
        
        {/* ВЕРХНЯЯ ЧАСТЬ (Лого, Поиск, Контакты) */}
        <div className="header__top">
          <a href="/" className="header__logo">
            <img src={logo} alt="Waggy Pet Shop Logo" />
          </a>

          <div className="header__search">
            <input 
              type="text" 
              placeholder="Search for more than 10,000 products"
              value={searchText}
              onChange={handleSearchChange}
            />
            <button type="button" className="search-btn">
              <img src={loupe} alt="Search" />
            </button>
          </div>

          <div className="header__contacts">
            <div className="contact-item">
              <span className="label">Phone</span>
              <p>+980-34-984-089</p>
            </div>
            <div className="contact-item">
              <span className="label">Email</span>
              <p>waggy@gmail.com</p>
            </div>
          </div>
        </div>

        {/* НИЖНЯЯ ЧАСТЬ (Навигация, Иконки) */}
        <div className="header__bottom">
          <nav className="header__nav">
            <ul>
              <li><a href="#" className="active">Home</a></li>
              <li><a href="#">Page</a></li>
              <li><a href="#">Shop</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Offers</a></li>
            </ul>
          </nav>

          <div className="header__actions">
            <a href="#" className="action-btn">
              <img src={account} alt="Account" />
            </a>
            <Link to="/favorite" className="action-btn">
              <img src={heart} alt="Wishlist" />
              {wishlistCount > 0 && (
                <span className="badge">{wishlistCount}</span>
              )}
            </Link>
            <Link to="/cart" className="action-btn cart">
              <img src={cart} alt="Cart" />
              {cartCount > 0 && (
                <span className="badge">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;