export type ServiceView = "catalog" | "detail" | "booking";

export type Service = {
  id: string | number;
  title: string;
  price: string;
  duration: string;
  image?: string;
  description?: string;
};
