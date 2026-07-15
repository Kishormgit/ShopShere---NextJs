"use client";

import { useState } from "react";
import { products } from "@/app/data/product"; 
import ProductCard from "../components/featured/ProductCard";
import "./products.css";

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    "Electronics",
    "Accessories",
    "Fashion",
    "Furniture",
    "Footwear",
    "Beauty",
    "Sports",
    "Fitness",
    "Home",
  ];

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <main className="products-page">

      <section className="products-hero">

        <h1>Our Products</h1>

        <p>
          Discover premium quality products at the best prices.
        </p>

      </section>


      <section className="products-toolbar">

        <input
          type="text"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="sort-select"
        >
          <option value="default">Sort By</option>
          <option value="low">Price : Low → High</option>
          <option value="high">Price : High → Low</option>
          <option value="rating">Highest Rating</option>
        </select>

      </section>

      <section className="category-filter">

        {categories.map((item) => (

          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active" : ""}
          >
            {item}
          </button>

        ))}

      </section>

      <section className="product-grid">

        {filteredProducts.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </section>

    </main>
  );
}