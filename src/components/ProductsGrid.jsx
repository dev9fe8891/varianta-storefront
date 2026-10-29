import { useLoaderData } from "react-router-dom";
import { Link } from "react-router-dom";

function ProductsGrid() {
  const { products } = useLoaderData();
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const { id, image, title, basePrice } = product;
        return (
          <Link key={id} to={`/products/${id}`}>
            <img src={image} alt={title} />
            <div>{title}</div>
            <div>${basePrice}</div>
          </Link>
        );
      })}
    </div>
  );
}

export default ProductsGrid;
