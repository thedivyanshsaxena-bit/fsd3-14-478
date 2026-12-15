import React from 'react'

const Products19 = () => {
    const loadProducts = async () => {
      const res = await fetch("https://dummyjson.com/products");
      if(!res.ok){
        throw new Error("Failed To Fetch Products")
      const data = await res.json();
      const products=await res.json();
      return data.products;
    }
  };

  const productPromise=loadProducts();
  const ProductList=()=>{
    const products=use(productPromise);
    return(
        <>
        <h1>Product List</h1>
        </>
    )
  }
  return (
    <div>Products19</div>
  )
}

export default Products19