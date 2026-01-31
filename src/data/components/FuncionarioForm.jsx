import { useState, useEffect } from 'react'
import { Modal, Button, Form } from 'react-bootstrap'

function FuncionarioForm({ show, onHide, onSave, funcionario }) {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    cargo: '',
    departamento: '',
    salario: '',
    dataAdmissao: ''
  })

  useEffect(() => {
    if (funcionario) {
      setFormData(funcionario)
    } else {
      setFormData({
        nome: '',
        email: '',
        cargo: '',
        departamento: '',
        salario: '',
        dataAdmissao: ''
      })
    }
  }, [funcionario])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'salario' ? parseFloat(value) || '' : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
    onHide()
  }

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {funcionario ? 'Editar Funcionário' : 'Novo Funcionário'}
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nome</Form.Label>
            <Form.Control
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
              placeholder="Digite o nome completo"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Digite o email"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Cargo</Form.Label>
            <Form.Control
              type="text"
              name="cargo"
              value={formData.cargo}
              onChange={handleChange}
              required
              placeholder="Digite o cargo"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Departamento</Form.Label>
            <Form.Select
              name="departamento"
              value={formData.departamento}
              onChange={handleChange}
              required
            >
              <option value="">Selecione o departamento</option>
              <option value="TI">TI</option>
              <option value="Recursos Humanos">Recursos Humanos</option>
              <option value="Financeiro">Financeiro</option>
              <option value="Marketing">Marketing</option>
              <option value="Comercial">Comercial</option>
              <option value="Design">Design</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Salário</Form.Label>
            <Form.Control
              type="number"
              name="salario"
              value={formData.salario}
              onChange={handleChange}
              required
              placeholder="Digite o salário"
              step="0.01"
              min="0"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Data de Admissão</Form.Label>
            <Form.Control
              type="date"
              name="dataAdmissao"
              value={formData.dataAdmissao}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit">
            Salvar
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default FuncionarioForm













