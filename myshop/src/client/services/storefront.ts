import { isAxiosError, isCancel } from "axios";
import { httpClient } from "../src/lib/httpClient";

export interface ServiceLink {
  label: string;
  description: string;
  url: string;
}

export interface StorefrontContent {
  categories: string[];
  services: ServiceLink[];
}

export const getStorefront = async (signal?: AbortSignal): Promise<StorefrontContent> => {
  try {
    const response = await httpClient.get<StorefrontContent>("/storefront", { signal });
    return response.data;
  } catch (error) {
    if (isCancel(error)) throw error;
    const status = isAxiosError(error) && error.response ? ` (${error.response.status})` : "";
    throw new Error(`Unable to load storefront content${status}`);
  }
};
