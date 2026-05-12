import { ColorKey } from "./color-key.interface";

export interface Category {
  id: number;
  name: string;
  description: string;
  color: ColorKey;
}