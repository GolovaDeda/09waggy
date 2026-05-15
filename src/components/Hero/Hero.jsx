import React from 'react';
import './Hero.scss';
// Импорт картинки собаки из папки assets
import dogImage from '../../assets/img/img.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          
          {/* Левая часть с картинкой */}
          <div className="hero__image-wrapper">
            <div className="hero__circle"></div>
            <img src={dogImage} alt="Happy Dog with Toy" className="hero__dog" />
          </div>

          {/* Правая часть с текстом */}
          <div className="hero__info">
            <span className="hero__discount">SAVE 10 - 20 % OFF</span>
            <h1 className="hero__title">
              Best Destination <br />
              For <span>Your Pets</span>
            </h1>
            
            <button className="hero__btn">
              SHOP NOW
              {/* Встроенная SVG стрелочка для кнопки */}
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 6H15M15 6L9 1M15 6L9 11" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Пагинация (точки внизу) */}
            <div className="hero__pagination">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;