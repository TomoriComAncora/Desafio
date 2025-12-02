import data from "./dados.json";

interface Estoque {
  codigoProduto: number;
  descricaoProduto: string;
  estoque: number;
}

interface Movimentacao {
  id: number;
  tipo: "entrada" | "saida";
  codigoProduto: number;
  quantidade: number;
}

const estoque: Estoque[] = data.estoque;

const movimentacao: Movimentacao[] = [];

console.log(estoque);

const verificarTotal = () =>
  estoque.reduce((acumulador, numero) => numero.estoque + acumulador, 0);
console.log("O total de itens no estoque: ", verificarTotal());

function fazerMovimentacao(
  produtos: Estoque[],
  tipo: "entrada" | "saida",
  codigoProduto: number,
  quantidade: number
) {
  const produto = produtos.find((p) => p.codigoProduto === codigoProduto);

  if (!produto) {
    return console.log(`O produto não existe no estoque.`);
  }

  if (tipo == "saida" && produto.estoque < quantidade) {
    return console.log(
      `${produto.descricaoProduto} não tem estoque para dar saída.`
    );
  }

  if (tipo == "entrada") {
    produto.estoque += quantidade;
  } else {
    produto.estoque -= quantidade;
  }

  const id = gerarId();

  const mov: Movimentacao = {
    id,
    tipo,
    codigoProduto,
    quantidade,
  };

  movimentacao.push(mov);
}

let contador = 0;
function gerarId(): number {
  contador++;
  return contador;
}

fazerMovimentacao(estoque, "entrada", 105, 2);
console.log("Movimentação", movimentacao);

console.log("O total de itens no estoque: ", verificarTotal());

fazerMovimentacao(estoque, "saida", 103, 100);
console.log("Movimentação", movimentacao);


console.log("O total de itens no estoque: ", verificarTotal());

console.log(estoque);