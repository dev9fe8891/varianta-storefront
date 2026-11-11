import { useLoaderData } from "react-router-dom";
import { Link } from "react-router-dom";
import { formatPrice } from "../utils";

function ProductsList() {
  const { products } = useLoaderData();
  return (
    <div className="grid">
      {products.map((product) => {
        const { id, image, title, basePrice } = product;
        return (
          <Link key={id} to={`/products/${id}`}>
            <img src={image} alt={title} />
            <div>{title}</div>
            <div>{formatPrice(basePrice)}</div>
          </Link>
        );
      })}
    </div>
  );
}

export default ProductsList;
