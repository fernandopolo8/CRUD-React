import React from 'react';
import { useItems } from '../context/ItemContext';
import { Container, Table, Button, Spinner, Alert, Stack } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const DashboardPage: React.FC = () => {
  const { items, loading, error, deleteItem } = useItems();

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o item "${name}"?`)) {
      try {
        await deleteItem(id);
      } catch (err) {
        alert('Falha ao excluir item.');
      }
    }
  };

  const renderTableBody = () => {
    if (loading) {
      return (
        <tr>
          <td colSpan={3} className="text-center">
            <Spinner animation="border" size="sm" /> Carregando...
          </td>
        </tr>
      );
    }
    
    if (error) {
      return (
        <tr>
          <td colSpan={3}>
            <Alert variant="danger" className="mb-0">{error}</Alert>
          </td>
        </tr>
      );
    }

    if (items.length === 0) {
      return (
        <tr>
          <td colSpan={3} className="text-center">
            Nenhum item cadastrado.
          </td>
        </tr>
      );
    }

    return items.map((item) => (
      <tr key={item.id}>
        <td>{item.nome}</td>
        <td>{item.descricao}</td>
        <td className="text-center">
          <Stack direction="horizontal" gap={2} className="justify-content-center">
            <LinkContainer to={`/dashboard/edit/${item.id}`}>
              <Button
                variant="outline-secondary"
                size="sm"
              >
                Editar
              </Button>
            </LinkContainer>

            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => handleDelete(item.id, item.nome)}
            >
              Excluir
            </Button>
          </Stack>
        </td>
      </tr>
    ));
  };

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Dashboard</h1>
        
        <LinkContainer to="/dashboard/new">
          <Button variant="primary">
            Adicionar Novo Item
          </Button>
        </LinkContainer>

      </div>
      
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Descrição</th>
            <th className="text-center" style={{ width: '150px' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {renderTableBody()}
        </tbody>
      </Table>
    </Container>
  );
};

export default DashboardPage;