import "../../App.css";
import "./formulario-de-evento.estilos.css";
import TituloFormulario from "../TituloFormulario/tituloFormulario";
import CampoDeFormulario from "../CampoFormulario/campoFormulario";
import Label from "../Label/label";
import CampoDeEntrada from "../CampoEntrada/campoEntrada";
import Botao from "../Botao/index";
import ListaSuspensa from "../ListaSuspensa";

// props é um OBJETO
// props.children

//props.alguma coisa

function FormularioDeEvento() {
  return (
    <form className="form-evento">
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>

      <div className="campos">
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">Qual o nome do evento?</Label>
          <CampoDeEntrada
            type="text"
            id="nomeEvento"
            placeholder="Sumner dev hits"
            name="nomeEvento"
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="dataEvento">Data do evento</Label>
          <CampoDeEntrada
            type="date"
            id="dataEvento"
            placeholder="Sumner dev hits"
            name="dataEvento"
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="dataEvento">Data do evento</Label>
            <ListaSuspensa/>
        </CampoDeFormulario>
      </div>

      <div className="acoes">
        <Botao>Criar evento</Botao>
      </div>
    </form>
  );
}

export default FormularioDeEvento;
