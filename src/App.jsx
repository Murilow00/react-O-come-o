import Header from "./components/header";
import './App.css';
import Footer from "./components/Footer";
import Botao from "./components/Botao";
import Prato from "./components/prato";

function App() {

  return(
    <>
    <Header></Header>
    <div>
      <h1>Olá Mundo React</h1>
      <p>Editando App.jsx</p>
    </div>
    <div>
    </div>
    <Footer></Footer>
    <Botao></Botao>
    <Prato></Prato>
    </>
  )
}
export default App
