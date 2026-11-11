import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { BsFillGridFill, BsList } from "react-icons/bs";

import ProductsGrid from "./ProductsGrid";
import ProductsList from "./ProductsList";

function ProductsContainer() {
  const { products, pagination } = useLoaderData();

  const [viewMode, setViewMode] = useState("grid");

  const getViewButtonClassName = (mode) => (mode === viewMode ? "border" : "");

  const productsView =
    viewMode === "grid" ? <ProductsGrid /> : <ProductsList />;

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
