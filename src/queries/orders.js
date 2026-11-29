import api from "../lib/axios";

const normalizeOrderParams = (params) => ({
  sort: params.sort || "createdAt",
  order: params.order || "desc",
  page: Number(params.page) || 1,
  limit: Number(params.limit) || 12,
});

export const ordersQuery = (params) => {
  const normalizedParams = normalizeOrderParams(params);

  return {
    queryKey: ["orders", "list", normalizedParams],

    queryFn: async () => {
      const response = await api.get("/orders", {
        params: normalizedParams,
      });

      return response.data;
    },
  };
};
