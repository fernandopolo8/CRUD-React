// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { ItemProvider } from './context/ItemContext';
import HomePage from './pages/Home';
import DashboardPage from './pages/Dashboard';
import ItemFormPage from './pages/ItemFormPage';

function App() {
  return (
    <ItemProvider>
      <Router>
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand as={NavLink} to="/">CRUD Itens</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={NavLink} to="/">Home</Nav.Link>
                <Nav.Link as={NavLink} to="/dashboard">Dashboard</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/new" element={<ItemFormPage />} />
            <Route path="/dashboard/edit/:id" element={<ItemFormPage />} />
          </Routes>
        </main>
      </Router>
    </ItemProvider>
  );
}

export default App;