export type Product = {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  subcategoryId?: string;
  brandId?: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
};
