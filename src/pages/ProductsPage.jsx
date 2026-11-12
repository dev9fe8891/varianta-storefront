import { ProductsContainer } from "../components";
import ProductsFilters from "../components/ProductsFilters";
import api from "../lib/axios";

export const loader = async () => {
  const [productsResponse, categoriesResponse] = await Promise.all([
    api.get("/products"),
    api.get("/categories"),
  ]);
  console.log(productsResponse, categoriesResponse);

  return {
    products: productsResponse.data.data,
    categories: categoriesResponse.data,
    pagination: productsResponse.data.pagination,
  };
};

function ProductsPage() {
  return (
    <>
      <ProductsFilters />
      <ProductsContainer />
    </>
  );
}

export default ProductsPage;
