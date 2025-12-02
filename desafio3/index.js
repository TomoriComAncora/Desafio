"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function diferencaDeDias(inicio) {
    const hoje = new Date();
    const diferenca = hoje.getTime() - inicio.getTime();
    return Math.floor(diferenca / (1000 * 60 * 60 * 24));
}
function calcularJuros(valor, diasCorrentes) {
    if (diasCorrentes <= 1) {
        return console.log(`O valor da sua conta é ${valor}, você não tem juros correntes nessa conta`);
    }
    if (diasCorrentes > 1) {
        const valorComJuros = valor * (1 + 0.025 * diasCorrentes);
        return console.log(`O valor original da sua conta era de ${valor}, mas foram aplicados juros de ${diasCorrentes} dias, então você deverá pagar ${valorComJuros}.`);
    }
}
calcularJuros(1000, diferencaDeDias(new Date("2025-12-02")));
//# sourceMappingURL=index.js.map