import {Table, table} from 'react-bootstrap'
import FuncionarioItem from './FuncionarioItem'

function FuncionarioList({funcionarios , onEdit , onDelet}) {
    if (funcionarios.lenth ===0) {
        <div className='alert alert-info text-center'>
            nem um funcionario cadastrado
        </div>
    }
    return (
        <Table striped border hover responsive>
            <thead className='table-dark'>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Cargo</th>
                    <th>Departamento</th>
                    <th>Salario</th>
                    <th>Data Admissão</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {funcionarios.map(funcionario => (
                    <FuncionarioItem
                    key={funcionario.id}
                    funcionario={funcionario}
                    onEdit={onEdit}
                    onDelete={onDelet}
                    />
                ))}
            </tbody>
        </Table>
    )
}export default FuncionarioList