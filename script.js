const vendas = [150, 0, null, 300, 50, 10, 1200, "CANCELADA", 55];

let total = 0;

for (let i = 0; i < vendas.length; i++) {
  const venda = vendas[i];

  // Verifica se é um número válido e > 0
  if (typeof venda === "number" && venda > 0) {
    const valorComImposto = venda * 0.9; // aplica taxa de imposto de 10%
    total += valorComImposto; // acumula no total
  }
}

console.log("Faturamento Final (Estruturado): R$", total.toFixed(2));





const ehVendaValida = (venda) => typeof venda === "number" && venda > 0;
const aplicarImposto = (venda) => venda * 0.9;

const faturamentoFinal = vendas
  .filter(ehVendaValida)
  .map(aplicarImposto)
  .reduce((total, venda) => total + venda, 0);

console.log("Faturamento Final (Funcional): R$", faturamentoFinal.toFixed(2));