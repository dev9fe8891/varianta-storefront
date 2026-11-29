import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { BsFillGridFill, BsList } from "react-icons/bs";

import ProductsGrid from "./ProductsGrid";
import ProductsList from "./ProductsList";
import { productsQuery } from "../queries/products";

function ProductsContainer() {
  const [searchParams] = useSearchParams();
  const params = Object.fromEntries(searchParams);

  const { data } = useQuery(productsQuery(params));

  const { data: products, pagination } = data;

  const [viewMode, setViewMode] = useState("grid");

  const getViewButtonClassName = (mode) => (mode === viewMode ? "border" : "");

  const productsView =
    viewMode === "grid" ? (
      <ProductsGrid products={products} />
    ) : (
      <ProductsList products={products} />
    );

  return (
    <>
      <div>
        {pagination.total} product
        {pagination.total !== 1 && "s"}
      </div>

      <button
        onClick={() => setViewMode("grid")}
        className={getViewButtonClassName("grid")}
        aria-label="Grid view"
        aria-pressed={viewMode === "grid"}
      >
        <BsFillGridFill />
      </button>

      <button
        onClick={() => setViewMode("list")}
        className={getViewButtonClassName("list")}
        aria-label="List view"
        aria-pressed={viewMode === "list"}
      >
        <BsList />
      </button>

      {products.length === 0 ? <div>No products found</div> : productsView}
    </>
  );
}

export default ProductsContainer;
