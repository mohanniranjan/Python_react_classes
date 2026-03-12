import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Products = () => {
  const { products, addToCart } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h3> Products</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "15px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              textAlign: "center",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              width="100"
              height="100"
            />
            <h4>{product.title.slice(0, 20)}...</h4>
            <p>️₹{product.price}</p>️
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
