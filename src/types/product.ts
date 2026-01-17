export interface Product {
  id: string;
  owner: string;
  name: string;
  description: string;
  category: string;
  category_name: string;
  price: number;
  stock: number;
  rating: number;
  image: string | null;
  image_public_id: string | null;
  created_at: string;
}

export interface ProductFormData {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  image: string | null;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}
