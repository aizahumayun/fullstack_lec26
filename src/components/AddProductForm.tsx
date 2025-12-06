import React from "react";
import type { ProductType } from "../types/types";
import { useForm, type SubmitHandler } from "react-hook-form";
import { FaStar } from "react-icons/fa";

interface AddProductFormProps {
  onAddProduct: (newProduct: ProductType) => void;
}
const categories = [
  "Accessories",
  "Fitness",
  "Clothing",
  "Electronics",
  "Other",
];
const AddProductForm = ({ onAddProduct }: AddProductFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductType>({
    defaultValues: {
      name: "",
      price: 0,
      category: "",
      quantity: 0,
      rating: 3,
    },
  });
  const onSubmit: SubmitHandler<ProductType> = (data) => {
    onAddProduct(data);
    reset();
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ maxWidth: 400 }}
        className="flex flex-col text-left"
      >
        <label>Name</label>
        <input
          {...register("name", { required: "Product name is required" })}
          placeholder="e.g: Smart Watch"
          className="border-2 border-neutral-400 rounded-md hover:border-neutral-600 hover:rounded-lg mb-2 p-1 "
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}

        <label>Price (₦)</label>
        <input
          type="number"
          {...register("price", { required: true, min: 1 })}
          placeholder="e.g: 5000"
          className="border-2 border-neutral-400 rounded-md hover:border-neutral-600 hover:rounded-lg mb-2 p-1 "
        />

        <label>Category</label>
        <select
          {...register("category", { required: true })}
          className="border-2 border-neutral-400 rounded-md hover:border-neutral-600 hover:rounded-lg mb-2 p-1 "
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <span className="text-red-500 text-sm mb-2">
            {" "}
            category is required
          </span>
        )}

        <label>Quantity</label>
        <input
          type="number"
          {...register("quantity", { required: true, min: 1 })}
          placeholder="e.g: 10"
          className="border-2 border-neutral-400 rounded-md hover:border-neutral-600 hover:rounded-lg mb-2 p-1 "
        />

        <label>Rating (1–5)</label>

        <div className="flex items-center gap-1 mb-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setValue("rating", star)} // <-- react hook form value set
              className={`text-2xl cursor-pointer transition
        ${star <= watch("rating") ? "text-yellow-500" : "text-gray-400"}`}
            >
             <FaStar />

            </span>
          ))}
        </div>

        <input type="hidden" {...register("rating", { required: true })} />
        {errors.rating && (
          <p className="text-red-500 text-sm">Rating is required</p>
        )}

        <button
          type="submit"
          className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-600"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProductForm;
