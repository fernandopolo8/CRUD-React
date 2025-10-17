import { Item } from '../types/item';
import { v4  } from 'uuid';

const ITEMS_KEY = 'crudItems';

const getItems = (): Item[] => {
  const itemsJson = localStorage.getItem(ITEMS_KEY);
  return itemsJson ? JSON.parse(itemsJson) : [];
};

const saveItems = (items: Item[]) => {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
};

export const itemService = {
  getAll: (): Promise<Item[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getItems());
      }, 500);
    });
  },

  create: (itemData: Omit<Item, 'id'>): Promise<Item> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const items = getItems();
        const newItem: Item = {
          id: v4(),
          ...itemData,
        };
        items.push(newItem);
        saveItems(items);
        resolve(newItem);
      }, 500);
    });
  },

  update: (updatedItem: Item): Promise<Item> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let items = getItems();
        items = items.map((item) =>
          item.id === updatedItem.id ? updatedItem : item
        );
        saveItems(items);
        resolve(updatedItem);
      }, 500);
    });
  },

  delete: (id: string): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let items = getItems();
        items = items.filter((item) => item.id !== id);
        saveItems(items);
        resolve();
      }, 500);
    });
  },
};