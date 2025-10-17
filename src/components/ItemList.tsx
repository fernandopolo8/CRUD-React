import React from 'react';
import { ListGroup, Spinner, Alert } from 'react-bootstrap';
import { ItemListProps } from '../types/ItemList';

const ItemList: React.FC<ItemListProps> = ({ items, loading, error }) => {
  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Carregando itens...</p>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (items.length === 0) {
    return <Alert variant="info">Nenhum item cadastrado.</Alert>;
  }

  return (
    <ListGroup>
      {items.map((item) => (
        <ListGroup.Item key={item.id}>
          <div className="fw-bold">{item.nome}</div>
          {item.descricao}
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default ItemList;