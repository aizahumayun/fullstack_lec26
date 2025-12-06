import React from "react";
import type { ProductType } from "../types/types";

interface ProductListTableProps {
  products: ProductType[];
}

const ProductListTable = ({ products }: ProductListTableProps) => {
  return (
    <div className="overflow-x-auto mt-8 text-left">
      <table className="w-full border text-sm">
        <thead className="bg-gray-200">
          <tr className="font-bold text-lg text-black">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price (₦)</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Quantity</th>
            <th className="p-2 border">Rating</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td className="text-center p-3 text-gray-500 border" colSpan={5}>
                Loading products...
              </td>
            </tr>
          ) : (
            products.map((p, i) => (
              <tr
                key={i}
                className={i % 2 ? "bg-gray-200 text-gray-700" : "bg-white text-gray-700"} 
              >
                <td className="p-2 border">{p.name}</td>
                <td className="p-2 border">₦{p.price.toLocaleString()}</td>
                <td className="p-2 border">{p.category}</td>
                <td className="p-2 border">{p.quantity}</td>
                <td className="p-2 border"> {p.rating}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductListTable;
