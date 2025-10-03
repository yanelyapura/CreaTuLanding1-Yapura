import React from 'react';

const CartWidget = () => {
  return (
    <div className="cart-widget">
      <svg 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="m1 1 4 4 13 0 3 8-13 0"></path>
      </svg>
      <span className="cart-badge">3</span>
    </div>
  );
};

export default CartWidget;
