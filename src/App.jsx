import { useState } from "react";
import "./App.css";

import Sidebar2 from "./components/Sidebar2";
import Produtos from "./components/Produtos";
import Dashboard from "./components/Dashboard";
import CadastroCliente from "./components/CadastroCliente";
import Carrinho from "./components/Carrinho";
import HistoricoVendas from "./components/HistoricoVendas";
import Orcamentos from "./components/Orcamentos";
function App() {
  const [pagina, setPagina] = useState("dashboard");

  function renderPagina() {
    switch (pagina) {
      case "produtos":
        return <Produtos />;

      case "clientes":
        return <CadastroCliente />;

    case "carrinho":
  return <Carrinho />;
  case "orcamentos":
  return <Orcamentos />;
case "historico":
  return <HistoricoVendas />;
      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="app">
      <Sidebar2 pagina={pagina} setPagina={setPagina} />

      <main className="conteudo">
        {renderPagina()}
      </main>
    </div>
  );
}

export default App;