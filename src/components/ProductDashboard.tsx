import React, { useEffect, useState } from "react";
import type { ProductType } from "../types/types";
import AddProductForm from "./AddProductForm";
import ProductListTable from "./ProductListTable";

const ProductDashboard = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("products.json");
        const data: ProductType[] = await response.json();
        setProducts(data);
      } catch (error) {
        console.log("Failed to Load Products", error);
      }
    };
    fetchProducts();
  }, []);

  const handleProductAdd = (newProduct: ProductType) => {
    setProducts((prev) => [...prev, newProduct]);
  };

  return (
    <div className="p-20">
      <div className="bg-white h-fit w-md p-7 text-black">
        <h1 className="font-bold text-2xl">Add New Product</h1>
        <AddProductForm onAddProduct={handleProductAdd} />
      </div>
      <div>
        <ProductListTable products={products} />
      </div>
    </div>
  );
};

export default ProductDashboard;
