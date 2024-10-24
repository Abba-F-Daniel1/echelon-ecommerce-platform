import React from "react";

const Button = ({ label, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-primary text-accent font-montserrat font-normal text-base uppercase px-6 py-2 rounded ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
