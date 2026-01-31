import { useState, useEffect } from 'react'
import { Container, Button, Row, Col } from 'react-bootstrap'
import FuncionarioList from './components/FuncionarioList'
import FuncionarioForm from './components/FuncionarioForm'
import ConfirmModal from './components/ConfirmModal'
import dadosIniciais from './data/funcionarios.json'

function App() {
  const [funcionarios, setFuncionarios] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [funcionarioAtual, setFuncionarioAtual] = useState(null)
  const [idParaExcluir, setIdParaExcluir] = useState(null)

  useEffect(() => {
    const dadosSalvos = localStorage.getItem('funcionarios')
    if (dadosSalvos) {
      setFuncionarios(JSON.parse(dadosSalvos))
    } else {
      setFuncionarios(dadosIniciais)
      localStorage.setItem('funcionarios', JSON.stringify(dadosIniciais))
    }
  }, [])

  const salvarNoLocalStorage = (dados) => {
    localStorage.setItem('funcionarios', JSON.stringify(dados))
  }

  const handleNovo = () => {
    setFuncionarioAtual(null)
    setShowForm(true)
  }

  const handleEditar = (funcionario) => {
    setFuncionarioAtual(funcionario)
    setShowForm(true)
  }

  const handleConfirmarExclusao = (id) => {
    setIdParaExcluir(id)
    setShowConfirm(true)
  }

  const handleExcluir = () => {
    const novaLista = funcionarios.filter(f => f.id !== idParaExcluir)
    setFuncionarios(novaLista)
    salvarNoLocalStorage(novaLista)
    setShowConfirm(false)
    setIdParaExcluir(null)
  }

  const handleSalvar = (dados) => {
    let novaLista
    if (dados.id) {
      novaLista = funcionarios.map(f =>
        f.id === dados.id ? dados : f
      )
    } else {
      const novoId = funcionarios.length > 0
        ? Math.max(...funcionarios.map(f => f.id)) + 1
        : 1
      novaLista = [...funcionarios, { ...dados, id: novoId }]
    }
    setFuncionarios(novaLista)
    salvarNoLocalStorage(novaLista)
  }

  const funcionarioParaExcluir = funcionarios.find(f => f.id === idParaExcluir)

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="text-center">Sistema de Cadastro de Funcionários</h1>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col className="d-flex justify-content-between align-items-center">
          <span className="text-muted">
            Total de funcionários: {funcionarios.length}
          </span>
          <Button variant="success" onClick={handleNovo}>
            + Novo Funcionário
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <FuncionarioList
            funcionarios={funcionarios}
            onEdit={handleEditar}
            onDelete={handleConfirmarExclusao}
          />
        </Col>
      </Row>

      <FuncionarioForm
        show={showForm}
        onHide={() => setShowForm(false)}
        onSave={handleSalvar}
        funcionario={funcionarioAtual}
      />

      <ConfirmModal
        show={showConfirm}
        onHide={() => setShowConfirm(false)}
        onConfirm={handleExcluir}
        message={
          funcionarioParaExcluir
            ? `Tem certeza que deseja excluir o funcionário "${funcionarioParaExcluir.nome}"?`
            : 'Tem certeza que deseja excluir este funcionário?'
        }
      />
    </Container>
  )
}

export default App  