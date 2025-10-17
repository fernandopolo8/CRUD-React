import React from 'react';
import { Form, Button, Card, Spinner } from 'react-bootstrap';
import { ItemFormProps } from '../types/ItemForm';

const ItemForm: React.FC<ItemFormProps> = ({
  formData,
  isLoading,
  formTitulo,
  onFormChange,
  onFormSubmit,
  onCancel,
}) => {
  return (
    <Card>
      <Card.Header>
        <h2>{formTitulo}</h2>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={onFormSubmit}>
          <Form.Group className="mb-3" controlId="formItemName">
            <Form.Label>Nome do Item</Form.Label>
            <Form.Control
              type="text"
              name="nome"
              value={formData.nome}
              onChange={onFormChange}
              required
              disabled={isLoading}
            />
          </Form.Group>
          
          <Form.Group className="mb-3" controlId="formItemDescription">
            <Form.Label>Descrição</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="descricao"
              value={formData.descricao}
              onChange={onFormChange} 
              required
              disabled={isLoading}
            />
          </Form.Group>
          <div className="d-flex justify-content-end">
            <Button
              variant="secondary"
              onClick={onCancel} 
              className="me-2"
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button variant="primary" type="submit" disabled={isLoading}>
              {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Salvar'}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default ItemForm;