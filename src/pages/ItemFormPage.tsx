import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useItems } from '../context/ItemContext';
import { Item } from '../types/item';
import ItemForm from '../components/ItemForm';

const ItemFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { items, addItem, updateItem, loading: contextLoading } = useItems();

  const [formData, setFormData] = useState({ nome: '', descricao: '' });
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [pageLoading, setPageLoading] = useState<boolean>(false); 
  const [formTitulo, setFormTitulo] = useState<string>('Criar Novo Item');

  useEffect(() => {
    if (id) {
      if (!contextLoading) {
        const itemToEdit = items.find((item: Item) => item.id === id);
        if (itemToEdit) {
          setFormData({ nome: itemToEdit.nome, descricao: itemToEdit.descricao });
          setIsEdit(true);
          setFormTitulo('Editar Item');
        } 
      }
    } else {
      setFormData({ nome: '', descricao: '' });
      setIsEdit(false);
      setFormTitulo('Criar Novo Item');
    }
  }, [id, items, contextLoading]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPageLoading(true);

    try {
      if (isEdit && id) {
        await updateItem({ id, ...formData });
      } else {
        await addItem(formData);
      }
      navigate('/dashboard');
    } catch (err) {
      console.log('Falha ao salvar o item', err);
    } finally {
      setPageLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  return (
    <Container className="mt-4">
      <ItemForm
        formData={formData}
        isLoading={pageLoading}
        formTitulo={formTitulo}
        onFormChange={handleChange}
        onFormSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </Container>
  );
};

export default ItemFormPage;