import { Item } from "./item";

export interface ItemListProps {
  items: Item[];
  loading: boolean;
  error: string | null;
}