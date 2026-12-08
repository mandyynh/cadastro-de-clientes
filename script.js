const botao = document.getElementById("buscarCEP");
botao.addEventListener("click", async function() {
    const cep = document.getElementById("cep").value.replace(/\D/g, "");
    if (cep.length !== 8) {
        alert("Digite um CEP válido com 8 números!");
        return;
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            if (!resposta.ok) {
                throw new Error("Erro na consulta do CEP");
            }
        const dados = await resposta.json();
        if (dados.erro) {
            alert("CEP não encontrado!");
            return;
        }
        document.getElementById("endereco").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("estado").value = dados.uf;
    } catch (erro) {
        alert("Erro ao consultar o CEP. Verifique sua conexão.");
        console.error(erro);
    }
});

const clientes = JSON.parse(localStorage.getItem("clientes")) || [];

document.getElementById("formCliente").addEventListener("submit", function(event) {
    event.preventDefault();
    const cliente = {
    nome: document.getElementById("nome").value,
    telefone: document.getElementById("telefone").value,
    cpf: document.getElementById("cpf").value,
    cep: document.getElementById("cep").value,
    endereco: document.getElementById("endereco").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value
};
    clientes.push(cliente);
    localStorage.setItem(
        "clientes",
        JSON.stringify(clientes)
    );
    console.log(clientes);
    atualizarGrafico();
    atualizarTabela();
    alert("Cliente cadastrado com sucesso!");
    event.target.reset();
});

const ctx = document.getElementById("grafico");
const grafico = new Chart(ctx, {
    type: "bar",
    data: {
        labels: [],
        datasets: [{
            label: "Quantidade de clientes por cidade",
            data: [],
            backgroundColor: "#6495ED"
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0
                }
            }
        }
    }
});

function atualizarGrafico() {
    const cidades = {};
    clientes.forEach(cliente => {
        const cidade = cliente.cidade.trim().toUpperCase();
        cidades[cidade] = (cidades[cidade] || 0) + 1;
    });
    grafico.data.labels = Object.keys(cidades);
    grafico.data.datasets[0].data = Object.values(cidades);
    grafico.update();
}

atualizarGrafico();
function atualizarTabela() {
    const tabela = document.getElementById("corpoTabela");
    tabela.innerHTML = "";
    clientes.forEach(cliente => {
        const linha = document.createElement("tr");
        const campos = [
            cliente.nome,
            cliente.telefone,
            cliente.cidade,
            cliente.estado
        ];
        campos.forEach(campo => {
            const coluna = document.createElement("td");
            coluna.textContent = campo;
            linha.appendChild(coluna);
        });
        tabela.appendChild(linha);
    });
}

atualizarTabela();