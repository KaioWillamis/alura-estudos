import { useState } from "react";
import "./App.css";
import FormularioDeEvento from "./components/FormularioDeEvento/formularioDeEvento";
import Tema from "./components/Tema";
import Banner from "./components/Banner";
import CardEvento from "./components/CardEvento";
// no react, componentes são funções

function App() {
  const temas = [
    {
      id: 1,
      nome: "front-end",
    },
    {
      id: 2,
      nome: "back-end",
    },
    {
      id: 3,
      nome: "devops",
    },
    {
      id: 4,
      nome: "inteligência artificial",
    },
    {
      id: 5,
      nome: "data science",
    },
    {
      id: 6,
      nome: "cloud",
    },
  ];

  function adicionarEvento(evento) {
    //eventos.push(evento);
    //console.log('eventos => ', eventos);
    setEventos([...eventos, evento]);
  }

  const [eventos, setEventos] = useState([
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front",
    },
  ]);

  return (
    <main>
      <header>
        <img src="/LogoBranca.png" alt="" />
      </header>
      <section className="hero">
        <img src="/Hero image com texto_Md.png" alt="" />
      </section>
      <Banner />
      <FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento} />

      <section className="container">
        {temas.map(function (item) {
          return (
            <section key={item.id}>
              <Tema tema={item} />
              <div className="eventos">
                {eventos.map(function (item, indice) {
                  return <CardEvento evento={item} key={indice} />;
                })}
              </div>
            </section>
          );
        })}
      </section>
    </main>
  );
}

export default App;
