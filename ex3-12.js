function baixar(num, cvv, senha) {
    if (cvv.length == 3) {
        return `Nº: ${num}, CVV: ${cvv}, Senha: ${senha}`;
    }
    return `Dados Inválidos`
}
