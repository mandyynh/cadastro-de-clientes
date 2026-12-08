
# Sistema de Cadastro de Clientes

## Sobre o projeto

O projeto consiste em uma miniaplicação web de cadastro de clientes,
desenvolvida com o objetivo de aplicar os conceitos de desenvolvimento
orientado a componentes e reutilização de software.

A aplicação utiliza três componentes de terceiros: Bootstrap, ViaCEP
e Chart.js, responsáveis pela interface visual, consulta automática
de endereços e visualização gráfica dos dados, respectivamente.

## Objetivos

- Aplicar conceitos de desenvolvimento orientado a componentes.
- Reutilizar componentes de software existentes.
- Integrar bibliotecas e serviços externos.
- Automatizar a consulta de endereços.
- Apresentar informações por meio de gráficos.
- Desenvolver uma interface simples e responsiva.
- Reduzir o esforço de desenvolvimento através da reutilização.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.8
- API ViaCEP
- Chart.js
- LocalStorage
- Git
- GitHub

## Funcionalidades

- Cadastro de clientes.
- Consulta automática de endereço pelo CEP.
- Validação básica dos campos do formulário.
- Armazenamento local dos registros.
- Visualização dos clientes em uma tabela.
- Gráfico dinâmico de clientes por cidade.
- Atualização automática da tabela e do gráfico.
- Interface responsiva.

## Componentes reutilizados

### Bootstrap

Framework CSS utilizado para facilitar a construção da interface
visual da aplicação.

Foram reutilizados componentes e classes para formulários, campos
de entrada, botões, tabelas, espaçamento e responsividade.

Documentação: https://getbootstrap.com/docs/5.3/

### ViaCEP

Serviço web gratuito utilizado para consultar informações de endereço
a partir do CEP informado pelo usuário.

A integração foi realizada utilizando a Fetch API do JavaScript,
permitindo o preenchimento automático dos campos de endereço,
bairro, cidade e estado.

Documentação: https://viacep.com.br/

### Chart.js

Biblioteca JavaScript utilizada para criar gráficos dinâmicos.

No projeto, foi utilizada para apresentar a quantidade de clientes
cadastrados por cidade, atualizando o gráfico automaticamente
após cada novo cadastro.

Documentação: https://www.chartjs.org/docs/

## Tabela de seleção de componentes

| Critério | ViaCEP | Chart.js | Bootstrap |
|---|---|---|---|
| Tipo de componente | API REST | Biblioteca JavaScript | Framework CSS |
| Finalidade | Consulta de endereços | Visualização de dados | Construção da interface |
| Alternativa considerada | BrasilAPI | Google Charts | Bulma |
| Licença | Serviço gratuito, sem licença de software explicitamente identificada | MIT | MIT |
| Documentação | Exemplos de requisições e respostas | Guias, exemplos e referência da API | Guias e exemplos de componentes |
| Manutenção | Serviço disponível, sem periodicidade de atualização confirmada | Projeto mantido por uma comunidade ativa | Projeto com atualizações e versões publicadas |
| Integração | Fetch API | CDN | CDN |
| Vantagens | Simplicidade na consulta de CEP | Facilidade na criação de gráficos | Componentes prontos e responsivos |
| Limitações | Dependência de um serviço externo | Dependência do carregamento da biblioteca | Possíveis conflitos com CSS personalizado |
| Motivo da escolha | Facilidade de integração e preenchimento automático | Simplicidade e atualização dinâmica dos gráficos | Redução da quantidade de CSS desenvolvido manualmente |

## Comparação das alternativas

### ViaCEP e BrasilAPI

A BrasilAPI também disponibiliza consultas de CEP, além de outros
serviços relacionados a dados públicos brasileiros.

O ViaCEP foi escolhido por oferecer uma solução diretamente
relacionada à necessidade do sistema, com uma estrutura simples
de requisição e resposta.

### Chart.js e Google Charts

O Google Charts também permite criar diferentes tipos de gráficos
para aplicações web.

O Chart.js foi escolhido pela facilidade de integração com
JavaScript e pela possibilidade de atualizar os dados do gráfico
diretamente após cada cadastro.

### Bootstrap e Bulma

O Bulma também oferece classes CSS prontas para a construção
de interfaces responsivas.

O Bootstrap foi escolhido pela variedade de componentes disponíveis,
pela documentação e pela facilidade de adaptação dos formulários,
botões e tabelas existentes no projeto.

## Justificativa da reutilização

A utilização do Bootstrap, da API ViaCEP e da biblioteca Chart.js
possibilitou a reutilização de componentes de software previamente
desenvolvidos, reduzindo o esforço de implementação e a complexidade
do sistema.

O Bootstrap facilitou a construção de uma interface responsiva,
permitindo reutilizar componentes visuais e reduzir a quantidade
de código CSS personalizado.

A API ViaCEP automatizou a consulta de endereços, evitando a
necessidade de desenvolver uma base própria de códigos postais.

A biblioteca Chart.js permitiu criar gráficos dinâmicos sem
implementar manualmente todos os recursos de visualização de dados.

Dessa forma, a reutilização desses componentes contribuiu para
a produtividade da equipe, a organização do código e a redução
do esforço de desenvolvimento.

## Problema de integração e solução

### Problema identificado

Durante o desenvolvimento, a biblioteca Chart.js apresentava
inicialmente um gráfico com valores estáticos definidos diretamente
no código JavaScript.

Esses valores não correspondiam aos clientes cadastrados no
sistema, impedindo que o gráfico representasse os registros
armazenados.

### Código antes da adaptação

```javascript
data: {
    labels: ["A", "B", "C"],
    datasets: [{
        label: "Quantidade",
        data: [3, 5, 2]
    }]
}
```

### Solução implementada

Foi desenvolvida a função atualizarGrafico(), responsável por
percorrer os clientes cadastrados, agrupar os registros por cidade
e contabilizar a quantidade de clientes em cada localidade.

Os dados processados passaram a ser utilizados pela biblioteca
Chart.js para atualizar dinamicamente o gráfico.

```javascript
function atualizarGrafico() {

    const cidades = {};

    clientes.forEach(cliente => {
        const cidade = cliente.cidade;

        cidades[cidade] = (cidades[cidade] || 0) + 1;
    });

    grafico.data.labels = Object.keys(cidades);
    grafico.data.datasets[0].data = Object.values(cidades);

    grafico.update();
}
```

A função também foi integrada ao evento de cadastro e ao
carregamento da página.

### Resultado

Após a implementação, o gráfico passou a representar os dados
dos clientes cadastrados, atualizando-se automaticamente após
novos registros e recuperando as informações armazenadas
no LocalStorage.

Esse processo demonstrou a necessidade de adaptar um componente
existente às necessidades específicas da aplicação.

## Estrutura do projeto

- index.html: estrutura da página e integração com Bootstrap.
- style.css: estilização personalizada.
- script.js: lógica, armazenamento e integração dos componentes.
- README.md: documentação do projeto.

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo index.html no navegador.
4. Certifique-se de possuir conexão com a internet.
5. Utilize dados fictícios para testar o cadastro.

## Testes realizados

- Consulta de CEP válido.
- Consulta de CEP inexistente.
- Consulta de CEP inválido.
- Preenchimento automático do endereço.
- Cadastro de clientes fictícios.
- Validação dos campos obrigatórios.
- Atualização da tabela de clientes.
- Atualização dinâmica do gráfico.
- Contagem de clientes da mesma cidade.
- Persistência dos dados no LocalStorage.
- Responsividade da interface.
- Verificação de erros no console.
- Integração dos componentes do Bootstrap.

## Limitações

O sistema é um protótipo acadêmico e não possui banco de dados
externo ou autenticação de usuários.

Os registros são armazenados localmente no navegador e não
são compartilhados entre dispositivos.

A aplicação necessita de conexão com a internet para consultar
a API ViaCEP e carregar as bibliotecas externas pela CDN.

Por questões de segurança e privacidade, devem ser utilizados
somente dados fictícios.

## Integrantes

- Amanda Cruz Pereira
- Douglas Teixeira Martins
- Francisco Erlando de Sousa
- Richardson Carvalho de Amorim
- Rick Renna da Silva Pereira

## Finalidade

Projeto desenvolvido para fins acadêmicos, com foco no
desenvolvimento orientado a componentes e na reutilização
de software.
