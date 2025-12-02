"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const vendas_json_1 = __importDefault(require("../desafio/vendas.json"));
const vendas = vendas_json_1.default.vendas;
function calcularComissao(valor) {
    if (valor < 100) {
        return valor * 0;
    }
    else if (valor < 500) {
        return valor * 0.1;
    }
    else {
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
//# sourceMappingURL=index.js.map