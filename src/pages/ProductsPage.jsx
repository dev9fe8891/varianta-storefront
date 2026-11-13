import { ProductsContainer } from "../components";
import Pagination from "../components/Pagination";
import ProductsFilters from "../components/ProductsFilters";
import api from "../lib/axios";

export const loader = async ({ request }) => {
  const params = Object.fromEntries(new URL(request.url).searchParams);

  const [productsResponse, categoriesResponse] = await Promise.all([
    api.get("/products", { params }),
    api.get("/categories"),
  ]);

  return {
    products: productsResponse.data.data,
    categories: categoriesResponse.data,
    pagination: productsResponse.data.pagination,
    params,
  };
};

function ProductsPage() {
  return (
    <>
      <ProductsFilters />
      <ProductsContainer />
      <Pagination />
    </>
  );
}

export default ProductsPage;
