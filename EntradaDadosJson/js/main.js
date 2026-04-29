// Importação de functions
import { buscar_time } from "./opc.js";
import { calculo_pontos } from "./opc.js";
import { top_8 } from "./opc.js";
import { top_4_saldo } from "./opc.js";
import { calculo_desempenho } from "./opc.js";
import { ordenar_por_pontos } from "./opc.js";

// Conexão dos elementos com seletores
const input = document.querySelector('.entrada');
const botao = document.querySelector('#buscar');
const resultado = document.querySelector('#resultado');

// Funcionalidade do botão
botao.addEventListener('click', async () => {
    let nome = input.value;

    if (nome) {
        const html = await buscar_time(nome);
        resultado.innerHTML = html;

    } else {
        resultado.innerHTML = "Digite um nome para buscar.";
    }
});

// Alimentação da tabela top 8
async function preencher_tabela_top8() {

    let tabela = document.querySelector('#tabela_top8');

    let times = await top_8();

    for (let i = 0; i < times.length; i++) {

        let time = times[i];

        let jogos = time.v + time.e + time.d;
        let desempenho = calculo_desempenho(time.pontos, jogos);

        tabela.innerHTML += `
            <tr>
                <td>${time.time}</td>
                <td>${time.v}</td>
                <td>${time.e}</td>
                <td>${time.d}</td>
                <td>${time.pontos}</td>
                <td>${desempenho}%</td>
            </tr>
        `;
    }
}

preencher_tabela_top8();

// Alimentação da tabela saldo
async function preencher_tabela_saldo() {

    let tabela = document.querySelector('#tabela_saldo');

    let times = await top_4_saldo();

    for (let i = 0; i < times.length; i++) {

        let time = times[i];

        let pontos = calculo_pontos(time.v, time.e);
        let jogos = time.v + time.e + time.d;
        let desempenho = calculo_desempenho(pontos, jogos);

        tabela.innerHTML += `
            <tr>
                <td>${time.time}</td>
                <td>${time.gp}</td>
                <td>${time.gc}</td>
                <td>${time.saldo}</td>
                <td>${desempenho}%</td>
            </tr>
        `;
    }
}

preencher_tabela_saldo();

// Alimentação da tabela ordem
async function preencher_tabela_ordem() {

    let tabela = document.querySelector('#tabela_ordem');

    let times = await ordenar_por_pontos();

    for (let i = 0; i < times.length; i++) {

        let time = times[i];

        let jogos = time.v + time.e + time.d;
        let desempenho = calculo_desempenho(time.pontos, jogos);

        tabela.innerHTML += `
            <tr>
                <td>${time.time}</td>
                <td>${time.v}</td>
                <td>${time.e}</td>
                <td>${time.d}</td>
                <td>${time.pontos}</td>
                <td>${desempenho}%</td>
            </tr>
        `;
    }
}

preencher_tabela_ordem();

