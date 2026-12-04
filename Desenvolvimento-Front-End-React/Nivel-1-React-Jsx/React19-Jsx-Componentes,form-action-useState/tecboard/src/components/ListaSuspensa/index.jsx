import './lista-suspensa.estilos.css'

function ListaSuspensa(children){
    return(
        <select className="lista-suspensa-form">
            <option value="">Selecione uma opção</option>
        </select>
    )
}

export default ListaSuspensa