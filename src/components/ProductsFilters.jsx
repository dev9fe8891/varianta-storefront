import FormInput from "./FormInput";
import { Form, Link, useLoaderData } from "react-router-dom";
import FormSelect from "./FormSelect";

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
      <FormSelect
        id="category"
        label="select category"
        name="categoryId"
        options={[{ id: "", name: "All Categories" }, ...categories]}
      />
      <button type="submit">search</button>
      <Link to="/products">reset</Link>
    </Form>
  );
}

export default ProductsFilters;
