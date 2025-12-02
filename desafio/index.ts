import data from "../desafio/vendas.json";

interface vendasProps {
  vendedor: string;
  valor: number;
}

const vendas: vendasProps[] = data.vendas;

function calcularComissao(valor: number): number {
  if (valor < 100) {
    return valor * 0;
  } else if (valor < 500) {
    return valor * 0.1;
  } else {
    return (valor *= 0.5);
  }
}

const comissoes = vendas.map((v) => ({
  vendedor: v.vendedor,
  comissao: calcularComissao(v.valor),
}));

const vendedoresComComissao = comissoes.filter((c) => c.comissao > 0);
console.log("Vendedores com comissão por vendas");
console.log(vendedoresComComissao);
