import FormInput from "./FormInput";
import { Form, Link, useLoaderData } from "react-router-dom";

function ProductsFilters() {
  const { categories } = useLoaderData();

  return (
    <Form>
      <FormInput
        id="search"
        label="search product"
        type="search"
        name="search"
      />
      <button type="submit">search</button>
      <Link to="/products">reset</Link>
    </Form>
  );
}

export default ProductsFilters;
