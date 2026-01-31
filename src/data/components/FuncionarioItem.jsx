import { Button } from "bootstrap";

function FuncionarioItem({funcionario , onEdit, onDelete}) {
    const formatarSalario = (valor) => {
        return valor.toLocalecString('pt-BR' , {
            style: 'currency',
            currency: 'BRL',
        })
    }
    const formatarData = (data) => {
        return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR')
    }


return (
    <tr>
        <td>{funcionario.id}</td>
        <td>{funcionario.nome}</td>
        <td>{funcionario.email}</td>
        <td>{funcionario.cargo}</td>
        <td>{funcionario.departamento}</td>
        <td>{formatarSalario(funcionario.salario)}</td>
        <td>{formatarData(funcionario.dataAdmissão)}</td>
        <td>
            <Button variant='warning' size='sm' className = 'me-2' onClick={() => onEdit(funcionario.id)}>
              Excluir  
            </Button>
        </td>
    </tr>
)
}export default FuncionarioItem