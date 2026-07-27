import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
// import logo from "../assets/logo.png";
export function gerarOrcamento(cliente, itens, total) {
  const doc = new jsPDF();
// doc.addImage(logo, "PNG", 14, 8, 22, 22);
  // Cabeçalho
  doc.setFillColor(20, 120, 60);
  doc.rect(0, 0, 210, 30, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
doc.text("RP COMÉRCIO", 14, 18);

doc.setFontSize(12);
doc.text("Controles Remotos • Eletrônicos", 14, 26);

  // Dados do cliente
  doc.setTextColor(0, 0, 0);

  doc.setFontSize(16);
  doc.text("ORÇAMENTO", 14, 42);

  doc.setFontSize(12);
  doc.text(`Cliente: ${cliente}`, 14, 52);
  doc.text(`Data: ${new Date().toLocaleDateString("pt-BR")}`, 14, 60);

  // Produtos
  autoTable(doc, {
    startY: 70,
    head: [["Produto", "Qtd", "Valor Unit.", "Total"]],
    body: itens.map((item) => [
      item.produto,
      item.quantidade,
      `R$ ${Number(item.preco).toFixed(2)}`,
      `R$ ${Number(item.total).toFixed(2)}`,
    ]),
    headStyles: {
      fillColor: [20, 120, 60],
    },
  });

  // Total
  const y = doc.lastAutoTable.finalY + 15;

  doc.setFontSize(16);
  doc.text(`TOTAL: R$ ${Number(total).toFixed(2)}`, 14, y);

  // Rodapé
  doc.setFontSize(10);
  doc.text("Obrigado pela preferência!", 14, y + 15);
  doc.text("RP COMÉRCIO", 14, y + 22);

  doc.save(`Orcamento-${cliente}.pdf`);
}