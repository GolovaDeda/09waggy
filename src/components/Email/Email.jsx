import React from 'react';
import './Email.scss';

const Email = () => {
  return (
    <section className="email-section">
      {/* Фоновые элементы (лапки) */}
      <div className="paw-print paw-1"></div>
      <div className="paw-print paw-2"></div>

      <div className="container">
        <div className="email-content">
          <h2 className="email-title">
            Get <span>20% Off</span> On <br />
            First Purchase
          </h2>

          <form className="email-form">
            <input type="email" placeholder="Your Email Address" required />
            <input type="text" placeholder="Your Full Name" required />
            <textarea placeholder="Message" rows="1"></textarea>
            
            <button type="submit" className="submit-btn">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Email;