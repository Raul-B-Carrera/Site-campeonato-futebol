// Calculo de pontos
export function calculo_pontos(v, e) {
    let pontos = 0;

    if (v > 0) {
        pontos += (v * 3);
    }

    if (e > 0) {
        pontos += (e);
    }

    return pontos;
}

// Calculo de desempenho
export function calculo_desempenho(pontos, jogos) {
    let maximo = jogos * 3;

    let percentual = (pontos / maximo) * 100;

    return percentual.toFixed(2);
}

// Busca de time por nome
export async function buscar_time(nome_time) {
    let response = await fetch('./js/bd.json');
    let times = await response.json();

    let time = times.find(t =>
        t.time.toLowerCase() === nome_time.toLowerCase()
    );

    if (time) {
        let pontos = calculo_pontos(time.v, time.e);
        
        return `
                <p><strong>Time:</strong> ${time.time}</p>
                <p>Vitórias: ${time.v}</p>
                <p>Empates: ${time.e}</p>
                <p>Derrotas: ${time.d}</p>
                <p><strong>Pontos Calculados: ${pontos}</strong></p>
            `;
    } else {
        return `<p>Time não encontrado</p>`;
    }
}

// Definir os 8 melhores times com base na pontuação
export async function top_8() {
    let response = await fetch('./js/bd.json');
    let times = await response.json();

    for (let i = 0; i < times.length; i++) {
        let v = times[i].v;
        let e = times[i].e;

        times[i].pontos = calculo_pontos(v, e);
    }

    times.sort((a, b) => b.pontos - a.pontos);

    let melhores_times = times.slice(0, 8);

    return melhores_times;
}

// Calcular o saldo de gols e apresentar os 4 times com maior saldo
export async function top_4_saldo() {
    let response = await fetch('./js/bd.json');
    let times = await response.json();

    for (let i = 0; i < times.length; i++) {
        times[i].saldo = times[i].gp - times[i].gc;
    }

    times.sort((a, b) => b.saldo - a.saldo);

    return times.slice(0, 4);
}

//  Ordene os times com base na sua pontuação
export async function ordenar_por_pontos() {
    let response = await fetch('./js/bd.json');
    let times = await response.json();

    for (let i = 0; i < times.length; i++) {
        times[i].pontos = calculo_pontos(times[i].v, times[i].e);
    }

    times.sort((a, b) => b.pontos - a.pontos);

    return times;
}


