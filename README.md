
# Sistema de Cadastro de Clientes

## Sobre o projeto

O projeto consiste em um sistema web de cadastro de clientes,
desenvolvido com o objetivo de aplicar conceitos de reutilização
de componentes de software.

O sistema utiliza a API ViaCEP para consultar endereços
automaticamente e a biblioteca Chart.js para apresentar
graficamente a quantidade de clientes cadastrados por cidade.

## Objetivos

- Aplicar conceitos de reutilização de software.
- Integrar componentes externos a uma aplicação web.
- Facilitar o cadastro e a consulta de clientes.
- Apresentar informações por meio de gráficos.
- Desenvolver uma interface simples e responsiva.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- API ViaCEP
- Chart.js
- LocalStorage
- Git e GitHub

## Funcionalidades

- Cadastro de clientes.
- Consulta automática de endereço pelo CEP.
- Validação básica dos campos do formulário.
- Armazenamento local dos registros.
- Visualização dos clientes em uma tabela.
- Gráfico dinâmico de clientes por cidade.
- Interface responsiva.

## Componentes reutilizados

### ViaCEP

API utilizada para consultar informações de endereço a partir
do CEP informado pelo usuário.

Site: https://viacep.com.br/

### Chart.js

Biblioteca JavaScript utilizada para criar gráficos dinâmicos
com os dados dos clientes cadastrados.

Site: https://www.chartjs.org/


## Tabela comparativa dos componentes

| Critério | ViaCEP | Chart.js |
|---|---|---|
| Tipo de componente | API REST | Biblioteca JavaScript |
| Finalidade | Consulta de endereços | Visualização de dados |
| Integração | Fetch API | Importação por CDN |
| Entrada | CEP informado pelo usuário | Dados dos clientes cadastrados |
| Saída | Informações em formato JSON | Gráfico de barras |
| Vantagens | Preenchimento automático de endereços | Facilidade na criação de gráficos dinâmicos |
| Limitações | Depende da disponibilidade da API | Depende do carregamento da biblioteca |
| Dependência de internet | Sim | Sim, devido à utilização da CDN |
| Aplicação no projeto | Cadastro de clientes | Quantidade de clientes por cidade |
| Benefícios da reutilização | Evita a criação de uma base própria de CEPs | Evita a implementação de gráficos do zero |

## Justificativa da reutilização

A utilização da API ViaCEP e da biblioteca Chart.js
possibilitou a reutilização de componentes de software
previamente desenvolvidos, reduzindo o esforço de
implementação e a complexidade do sistema.

A API ViaCEP permitiu automatizar a consulta de endereços,
evitando a necessidade de desenvolver uma base própria de
códigos postais.

Já a biblioteca Chart.js possibilitou a criação de gráficos
dinâmicos sem a necessidade de implementar manualmente
todos os recursos de visualização de dados.

Dessa forma, a reutilização desses componentes contribuiu
para a produtividade da equipe, a redução do tempo de
desenvolvimento e a simplificação da implementação das
funcionalidades do sistema.


## Estrutura do projeto

- index.html: estrutura da página.
- style.css: estilização e responsividade.
- script.js: lógica e funcionalidades.
- README.md: documentação do projeto.

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo index.html no navegador.
4. Certifique-se de possuir conexão com a internet.

## Testes realizados

- Consulta de CEP válido e inválido.
- Consulta de CEP inexistente.
- Preenchimento automático do endereço.
- Cadastro de clientes fictícios.
- Validação dos campos obrigatórios.
- Atualização da tabela de clientes.
- Atualização do gráfico.
- Contagem de clientes da mesma cidade.
- Persistência dos dados no LocalStorage.
- Responsividade da interface.
- Verificação de erros no console.

## Limitações

O sistema é um protótipo acadêmico e não possui banco de
dados externo ou autenticação de usuários.

Os dados são armazenados localmente no navegador.
Por questões de segurança e privacidade, devem ser
utilizados somente dados fictícios.

## Integrantes

- Amanda Cruz Pereira
- Douglas Teixeira Martins
- Francisco Erlando de Sousa
- Richardson Carvalho de Amorim
- Rick Renna da Silva Pereira

## Finalidade

Projeto desenvolvido para fins acadêmicos.
