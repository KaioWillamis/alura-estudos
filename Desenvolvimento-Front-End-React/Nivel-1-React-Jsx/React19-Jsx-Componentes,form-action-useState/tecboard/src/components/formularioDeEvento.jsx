import './App.css'

// props é um OBJETO
// props.children

//props.alguma coisa
function TituloFormulario (props) {
    return (
        <h2>
            {props.children}
        </h2>
    )
}

function CampoDeFormulario({children}) {
    return (
        <fieldset>
            {children}
        </fieldset>
    )
}

function Label({children, htmlFor }){
    return(
        <label htmlFor={htmlFor}>
            {children}
        </label>
    )
}

function CampoDeEntrada(props) {
    return <input {...props} />
}

function FormularioDeEvento(){
    return (
        <form className="form-evento">
            <TituloFormulario>
                Preencha para criar um evento:
            </TituloFormulario>
            <CampoDeFormulario>
                <Label htmlFor="nome">
                    Qual o nome do evento?
                </Label>
                <CampoDeEntrada 
                type="text" 
                id="nome" 
                placeholder='Sumner dev hits'
                name="nomeEvento"/>
            </CampoDeFormulario>
        </form>
    )
}

export default FormularioDeEvento;