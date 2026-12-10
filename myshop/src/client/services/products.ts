import { isAxiosError, isCancel } from "axios";
import type { Product } from "../src/types/ProductResponse";
import { httpClient } from "../src/lib/httpClient";

export const getProducts = async (search?: string, signal?: AbortSignal): Promise<Product[]> => {
  try {
    const response = await httpClient.get<Product[]>("/products", {
      signal,
      params: search ? { search } : undefined,
    });
    return response.data;
  } catch (error) {
    if (isCancel(error)) throw error;
    const status = isAxiosError(error) && error.response ? ` (${error.response.status})` : "";
    throw new Error(`Unable to load products${status}`);
  }
};

export const getProduct = async (id: string, signal?: AbortSignal): Promise<Product> => {
  try {
    const response = await httpClient.get<Product>(`/products/${id}`, { signal });
    return response.data;
  } catch (error) {
    if (isCancel(error)) throw error;
    const status = isAxiosError(error) && error.response ? ` (${error.response.status})` : "";
    throw new Error(`Unable to load product${status}`);
  }
};
