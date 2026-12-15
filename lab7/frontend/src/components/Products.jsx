import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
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
  useEffect(() => {         // useEffect called automatically ,[]->dependency array means load only 1 time [n]->run n times
    loadProducts();
  }, []);

  return (
    <>
      <h1>Total {products.total} Products found </h1>
    </>
  );
};
export default Products;