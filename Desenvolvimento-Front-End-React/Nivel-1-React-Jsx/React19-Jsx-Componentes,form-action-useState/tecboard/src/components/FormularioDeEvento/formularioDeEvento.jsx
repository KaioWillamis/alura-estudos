import "../../App.css";
import "./formularioDeEvento.css";
import TituloFormulario from "../TituloFormulario/tituloFormulario";
import CampoDeFormulario from "../CampoFormulario/campoFormulario";
import Label from "../Label/label";
import CampoDeEntrada from "../CampoEntrada/campoEntrada";

// props é um OBJETO
// props.children

//props.alguma coisa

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