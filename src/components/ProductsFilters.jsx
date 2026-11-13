import FormInput from "./FormInput";
import { Form, Link, useLoaderData } from "react-router-dom";
import FormSelect from "./FormSelect";
import PriceRange from "./PriceRange";
import FormCheckbox from "./FormCheckbox";

function ProductsFilters() {
  const { categories, params } = useLoaderData();

  const { search, categoryId, maxPrice, inStock } = params;

  return (
    <Form>
      <FormInput
        id="search"
        label="search product"
        type="search"
        name="search"
        defaultValue={search}
      />
      <FormSelect
        id="category"
        label="select category"
        name="categoryId"
        options={[{ id: "", name: "All Categories" }, ...categories]}
        defaultValue={categoryId}
      />
      <PriceRange
        id="price"
        label="select price"
        name="maxPrice"
        price={maxPrice}
      />
      <FormCheckbox
        id="in-stock"
        label="in stock"
        // TODO: Implement in-stock filtering in the API and enable the name prop.
        // name="inStock"
        defaultChecked={inStock}
      />
      <button type="submit">search</button>
      <Link to="/products">reset</Link>
    </Form>
  );
}

export default ProductsFilters;
