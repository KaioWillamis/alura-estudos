import './lista-suspensa.estilos.css'

function ListaSuspensa({ temas, ...rest }){
    return(
        <select {...rest} className="lista-suspensa-form" defaultValue="" >
            <option value="" disabled>Selecione uma opção</option>
            {temas.map(function (item){
                return <option key={item.id} value={item.id}>
                    {item.nome}
                </option>
            })}
        </select>
    )
}

export default ListaSuspensa