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

function FormularioDeEvento({ temas, aoSubmeter }) {

  function aoFormSubmetido(formData) {
    console.log('opa, tá na hora de criar um novo evento', formData)
    const evento = {
      capa: formData.get('capa'),
      tema: temas.find(function(item){
        return String(item.id) === formData.get('tema')
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento'),
    }
    aoSubmeter(evento);
  }

  return (
    <form className="form-evento" action={aoFormSubmetido}>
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
          <Label htmlFor="nomeEvento">Qual o endereço da imagem de capa</Label>
          <CampoDeEntrada
            type="text"
            id="capaEvento"
            placeholder="http://..."
            name="capaEvento"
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
          <Label htmlFor="tema">Tema do evento</Label>
          <ListaSuspensa id="tema" name="tema" temas={temas} />
        </CampoDeFormulario>
      </div>

      <div className="acoes">
        <Botao>Criar evento</Botao>
      </div>
    </form>
  );
}

export default FormularioDeEvento;
