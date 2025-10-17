import React from 'react';
import { useItems } from '../context/ItemContext';
import { Container } from 'react-bootstrap';
import ItemList from '../components/ItemList'; 

const HomePage: React.FC = () => {
  const { items, loading, error } = useItems();

  return (
    <Container className="mt-4">
      <h1 className="mb-3">Lista de Itens</h1>
      <p>Estes são os itens atualmente cadastrados no sistema.</p>
      <ItemList items={items} loading={loading} error={error} />
    </Container>
  );
};

export default HomePage;