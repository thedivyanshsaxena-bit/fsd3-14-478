import React from 'react'

const Products19 = () => {
    const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  return (
    <div>Products19</div>
  )
}

export default Products19