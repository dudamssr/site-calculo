function reajustar() {
    let preco = Number(document.getElementById('preco').value);
    let resultado = document.getElementById('Salario');
    let bonus = 0;

    if (preco > 2000) {
        bonus = preco * 10 / 100;
    }

    let salarioComBonus = preco + bonus;

    resultado.innerHTML =
        `Bônus: R$ ${bonus.toFixed(2)}<br>
         Salário final: R$ ${salarioComBonus.toFixed(2)}`;
}
function calcularFrete() {
    let valorCompra = Number(document.getElementById('valorCompra').value);
    let resultado = document.getElementById('resultado2');
    let frete = 0;

    if (valorCompra >= 150) {
        frete = 0;
    } else {
        frete = 20;
    }

    let total = valorCompra + frete;

    resultado.innerHTML =
        `Valor da compra: R$ ${valorCompra.toFixed(2)}<br>
         Valor do frete: R$ ${frete.toFixed(2)}<br>
         Total a pagar: R$ ${total.toFixed(2)}`;
}
function calcularDesconto() {
    let valor = Number(document.getElementById('valorAbastecido').value);
    let resultado = document.getElementById('resultado3');
    let desconto = 0;

    if (valor > 200) {
        desconto = valor * 0.05;
    }

    let valorFinal = valor - desconto;

    resultado.innerHTML =
        `Valor abastecido: R$ ${valor.toFixed(2)}<br>
         Desconto: R$ ${desconto.toFixed(2)}<br>
         Valor final a pagar: R$ ${valorFinal.toFixed(2)}`;
}
function calcularTaxa() {
    let valorConta = Number(document.getElementById('valorConta').value);
    let resultado = document.getElementById('resultado4');
    let taxa = 0;

    if (valorConta > 100) {
        taxa = valorConta * 0.10;
    }

    let total = valorConta + taxa;

    resultado.innerHTML =
        `Valor da conta: R$ ${valorConta.toFixed(2)}<br>
         Taxa de serviço: R$ ${taxa.toFixed(2)}<br>
         Total a pagar: R$ ${total.toFixed(2)}`;
}
function calcularMulta() {
    let mensalidade = Number(document.getElementById('mensalidade').value);
    let dias = Number(document.getElementById('diasAtraso').value);
    let resultado = document.getElementById('resultado5');
    let multa = 0;

    if (dias > 0) {
        multa = mensalidade * 0.02;
    }

    let total = mensalidade + multa;

    resultado.innerHTML =
        `Valor da multa: R$ ${multa.toFixed(2)}<br>
         Total a pagar: R$ ${total.toFixed(2)}`;
}
function calcularCashback() {
    let valorCompra = Number(document.getElementById('valorCompraCashback').value);
    let resultado = document.getElementById('resultado6');
    let cashback = 0;

    if (valorCompra > 300) {
        cashback = valorCompra * 0.05;
    }

    let valorLiquido = valorCompra - cashback;

    resultado.innerHTML =
        `Valor do cashback: R$ ${cashback.toFixed(2)}<br>
         Valor líquido da compra: R$ ${valorLiquido.toFixed(2)}`;
}