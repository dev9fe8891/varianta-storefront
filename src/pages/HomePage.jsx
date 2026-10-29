import { Hero } from "../components";
import api from "../lib/axios";

export const loader = async () => {
  const response = await api.get("/products");
  console.log(response);

  const products = response.data.data;
  return { products };
};

function HomePage() {
  return (
    <>
      <Hero />
    </>
  );
}

export default HomePage;
