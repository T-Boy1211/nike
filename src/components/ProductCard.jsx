import React from "react";

const ProductCard = (
  image,
  name,
  price,
  originalPrice,
  percentage, 
  category,
  description,
  features,
  brand
) => {
  return (
    <div className="bg-black hover:scale-105 transition-transform duration-300">
      <img
        src={image}
        alt={name}
        className="w-200px h-200px"
      />
      <p>${price}</p>
      <p>${originalPrice} original price - {percentage}% off</p>
      <h1>{name}</h1>
      <p>{category}</p>
      <p>{description}</p>
      <p>{features}</p>
      <p>{brand}</p>
    </div>
  );
};

export default ProductCard;
