import React from "react";

// Componente Button
export const Button = ({ children, onClick, className }) => (
  <button className={`btn ${className}`} onClick={onClick}>
    {children}
  </button>
);

// Componente Card
export const Card = ({ children, className }) => (
  <div className={`card ${className}`}>
    <div className="card-body">
      {children}
    </div>
  </div>
);
