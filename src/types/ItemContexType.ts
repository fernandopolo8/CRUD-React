import { Item } from "./item";

export interface ItemContextType {
  items: Item[];
  loading: boolean;
  error: string | null;
  fetchItems: () => void;
  addItem: (itemData: Omit<Item, 'id'>) => Promise<void>;
  updateItem: (item: Item) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
}