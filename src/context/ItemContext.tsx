import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Item } from '../types/item';
import { itemService } from '../services/itemService';
import { ItemContextType } from '../types/ItemContexType';

const ItemContext = createContext<ItemContextType | undefined>(undefined);

export const ItemProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await itemService.getAll();
      setItems(data);
    } catch (err) {
      setError('Falha ao buscar itens.');
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (itemData: Omit<Item, 'id'>) => {
    await itemService.create(itemData);
    fetchItems(); 
  };

  const updateItem = async (item: Item) => {
    await itemService.update(item);
    fetchItems(); 
  };

  const deleteItem = async (id: string) => {
    await itemService.delete(id);
    fetchItems(); 
  };
  
  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <ItemContext.Provider value={{ items, loading, error, fetchItems, addItem, updateItem, deleteItem }}>
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = () => {
  const context = useContext(ItemContext);
  if (context === undefined) {
    throw new Error('useItems deve ser usado dentro de um ItemProvider');
  }
  return context;
};