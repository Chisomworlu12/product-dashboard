import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  brand?: string;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
  tags: string[];
  availabilityStatus: string;
  discountPercentage: number;
  meta: {
    createdAt: string;
    updatedAt: string;
  };
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface FetchProductsParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
}

export const fetchProducts = async ({
  page = 1,
  limit = 10,
  search = "",
  category = "",
}: FetchProductsParams): Promise<ProductsResponse> => {
  const skip = (page - 1) * limit;

  if (search) {
    const { data } = await axios.get<ProductsResponse>(
      `${BASE_URL}/products/search?q=${search}&limit=${limit}&skip=${skip}`
    );
    return data;
  }

  if (category) {
    const { data } = await axios.get<ProductsResponse>(
      `${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`
    );
    return data;
  }

  const { data } = await axios.get<ProductsResponse>(
    `${BASE_URL}/products?limit=${limit}&skip=${skip}`
  );
  return data;
};

export const fetchProductById = async (id: string): Promise<Product> => {
  const { data } = await axios.get<Product>(`${BASE_URL}/products/${id}`);
  return data;
};

export const fetchCategories = async (): Promise<{ slug: string; name: string; url: string }[]> => {
  const { data } = await axios.get(`${BASE_URL}/products/categories`);
  return data;
};

export const fetchAllProducts = async (): Promise<ProductsResponse> => {
  const { data } = await axios.get<ProductsResponse>(
    `${BASE_URL}/products?limit=194`
  );
  return data;
};

export const addProduct = async (product: Partial<Product>): Promise<Product> => {
  const { data } = await axios.post<Product>(
    `${BASE_URL}/products/add`,
    product
  );
  return data;
};