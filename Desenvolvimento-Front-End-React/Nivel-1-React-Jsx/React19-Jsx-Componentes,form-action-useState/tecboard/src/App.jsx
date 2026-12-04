import './App.css'
import FormularioDeEvento from './components/FormularioDeEvento/formularioDeEvento'
import Tema from './components/Tema'
import Banner from './components/Banner'
// no react, componentes são funções

function App() {
  
  const temas = [
    {
      id: 1,
      nome: 'front-end'
    },
        {
      id: 2,
      nome: 'back-end'
    },
        {
      id: 3,
      nome: 'devops'
    },
        {
      id: 4,
      nome: 'inteligência artificial'
    },
        {
      id: 5,
      nome: 'data science'
    },
        {
      id: 6,
      nome: 'cloud'
    },
  ]

  return (
    <main>
        <header>
          <img src="/LogoBranca.png" alt="" />
        </header>
        <section className='hero'>
          <img src="/Hero image com texto_Md.png" alt="" />
        </section>
        <Banner />
        <FormularioDeEvento/>
        <section>
          <Tema tema={temas[0]}/>
        </section>
        <section>
          <Tema tema={temas[1]}/>
        </section>
        <section>
          <Tema tema={temas[2]}/>
        </section>
        <section>
          <Tema tema={temas[3]}/>
        </section>
        <section>
          <Tema tema={temas[4]}/>
        </section>
        <section>
          <Tema tema={temas[5]}/>
        </section>
    </main>
  )
}

export default App
