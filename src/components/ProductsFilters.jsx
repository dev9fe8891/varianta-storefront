import FormInput from "./FormInput";
import { Form, Link, useLoaderData } from "react-router-dom";
import FormSelect from "./FormSelect";
import PriceRange from "./PriceRange";
import FormCheckbox from "./FormChackbox";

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
      <PriceRange id="price" label="select price" name="maxPrice" />
      <FormCheckbox id="in-stock" label="in stock" name="inStock" />
      <button type="submit">search</button>
      <Link to="/products">reset</Link>
    </Form>
  );
}

export default ProductsFilters;
