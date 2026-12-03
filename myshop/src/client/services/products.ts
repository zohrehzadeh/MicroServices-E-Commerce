import { isAxiosError, isCancel } from "axios";
import type { ProductResponse } from "../src/types/ProductResponse";
import { httpClient } from "../src/lib/httpClient";

export const getProducts = async (signal?: AbortSignal): Promise<ProductResponse[]> => {
  try {
    const response = await httpClient.get<ProductResponse[]>("/products", { signal });
    return response.data;
  } catch (error) {
    if (isCancel(error)) throw error;
    const status = isAxiosError(error) && error.response ? ` (${error.response.status})` : "";
    throw new Error(`Unable to load products${status}`);
  }
};
