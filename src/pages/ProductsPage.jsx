import { ProductsContainer } from "../components";
import api from "../lib/axios";

export const loader = async () => {
  const response = await api.get("/products");
  console.log(response);

  return {
    products: response.data.data,
    pagination: response.data.pagination,
  };
};

function ProductsPage() {
  return <ProductsContainer />;
}

export default ProductsPage;
