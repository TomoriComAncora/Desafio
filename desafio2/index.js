"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dados_json_1 = __importDefault(require("./dados.json"));
const estoque = dados_json_1.default.estoque;
const movimentacao = [];
console.log(estoque);
const verificarTotal = () => estoque.reduce((acumulador, numero) => numero.estoque + acumulador, 0);
console.log("O total de itens no estoque: ", verificarTotal());
function fazerMovimentacao(produtos, tipo, codigoProduto, quantidade) {
    const produto = produtos.find((p) => p.codigoProduto === codigoProduto);
    if (!produto) {
        return console.log(`O produto não existe no estoque.`);
    }
    if (tipo == "saida" && produto.estoque < quantidade) {
        return console.log(`${produto.descricaoProduto} não tem estoque para dar saída.`);
    }
    if (tipo == "entrada") {
        produto.estoque += quantidade;
    }
    else {
        produto.estoque -= quantidade;
    }
    const id = gerarId();
    const mov = {
        id,
        tipo,
        codigoProduto,
        quantidade,
    };
    movimentacao.push(mov);
}
let contador = 0;
function gerarId() {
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
//# sourceMappingURL=index.js.map