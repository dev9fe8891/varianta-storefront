import { Hero, LatestProducts } from "../components";
import api from "../lib/axios";

export const loader = async () => {
  const response = await api.get("/products", {
    params: {
      sort: "createdAt",
      order: "desc",
      limit: 6,
      page: 1,
    },
  });

  return {
    products: response.data.data,
  };
};

function HomePage() {
  return (
    <>
      <Hero />
      <LatestProducts />
    </>
  );
}

export default HomePage;
