import "./Sidebar2.css";

function Sidebar2({ pagina, setPagina }) {
  const menu = [
    { id: "dashboard", nome: "🏠 Dashboard" },
    { id: "produtos", nome: "📦 Produtos" },
    { id: "clientes", nome: "👥 Clientes" },
    { id: "carrinho", nome: "🛒 Carrinho" },
    { id: "orcamentos", nome: "📄 Orçamentos" },
    { id: "historico", nome: "📋 Histórico" },
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">RP COMÉRCIO</h2>

      {menu.map((item) => (
        <button
          key={item.id}
          className={pagina === item.id ? "menu ativo" : "menu"}
          onClick={() => setPagina(item.id)}
        >
          {item.nome}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar2;