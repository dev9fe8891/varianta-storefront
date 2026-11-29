import api from "../lib/axios";

export const latestProductsQuery = {
  queryKey: ["products", "latest"],

  queryFn: async () => {
    const response = await api.get("/products", {
      params: {
        sort: "createdAt",
        order: "desc",
        limit: 6,
        page: 1,
      },
    });

    return response.data.data;
  },
};

export const singleProductQuery = (productId) => ({
  queryKey: ["products", "detail", productId],

  queryFn: async () => {
    const [productResponse, optionsResponse, variantsResponse] =
      await Promise.all([
        api.get(`/products/${productId}`),
        api.get(`/products/${productId}/options`),
        api.get(`/products/${productId}/variants`),
      ]);

    const product = productResponse.data;
    const options = optionsResponse.data;
    const variants = variantsResponse.data;

    const productOptions = await Promise.all(
      options.map(async (option) => {
        const response = await api.get(
          `/products/${productId}/options/${option.id}/values`,
        );

        return {
          id: option.id,
          name: option.name,
          position: option.position,
          values: response.data.map((value) => ({
            id: value.id,
            name: value.name,
            position: value.position,
          })),
        };
      }),
    );

    return { product, productOptions, variants };
  },
});

const normalizeProductParams = (params) => ({
  ...(params.search?.trim() && { search: params.search.trim() }),
  ...(params.categoryId && { categoryId: params.categoryId }),
  ...(params.minPrice !== "" &&
    params.minPrice != null && { minPrice: Number(params.minPrice) }),
  ...(params.maxPrice !== "" &&
    params.maxPrice != null && { maxPrice: Number(params.maxPrice) }),
  sort: params.sort || "title",
  order: params.order || "asc",
  page: Number(params.page) || 1,
  limit: Number(params.limit) || 12,
});

export const productsQuery = (params) => {
  const normalizedParams = normalizeProductParams(params);

  return {
    queryKey: ["products", "list", normalizedParams],

    queryFn: async () => {
      const response = await api.get("/products", {
        params: normalizedParams,
      });

      return response.data;
    },
  };
};

export const categoriesQuery = {
  queryKey: ["categories"],

  queryFn: async () => {
    const response = await api.get("/categories");

    return response.data;
  },
};
