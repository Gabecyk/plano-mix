# Plano de Mix

`Análise e Desenvolvimento de Sistemas`

`Trabalho Interdisciplinar: Aplicação Móvel`

`4* Semestre`

Descrever resumidamente, em um ou dois parágrafos, o projeto que está sendo desenvolvido.

## Integrantes

* Gabriel Santiago
* Guilherme Nunes
* Maísa Fernanda
* Marcela Vitoria

## Orientador

* Humberto Nigri

## Instruções de utilização

Assim que a primeira versão do sistema estiver disponível, deverá complementar com as instruções de utilização. Descreva como instalar eventuais dependências e como executar a aplicação.

# Documentação

<ol>
<li><a href="docs/01-Documentação de Contexto.md"> Documentação de Contexto</a></li>
<li><a href="docs/02-Especificação do Projeto.md"> Especificação do Projeto</a></li>
<li><a href="docs/03-Metodologia.md"> Metodologia</a></li>
<li><a href="docs/04-Projeto de Interface.md"> Projeto de Interface</a></li>
<li><a href="docs/05-Arquitetura da Solução.md"> Arquitetura da Solução</a></li>
<li><a href="docs/06-Template Padrão da Aplicação.md"> Template Padrão da Aplicação</a></li>
<li><a href="docs/07-Programação de Funcionalidades.md"> Programação de Funcionalidades</a></li>
<li><a href="docs/08-Plano de Testes de Software.md"> Plano de Testes de Software</a></li>
<li><a href="docs/09-Registro de Testes de Software.md"> Registro de Testes de Software</a></li>
<li><a href="docs/10-Plano de Testes de Usabilidade.md"> Plano de Testes de Usabilidade</a></li>
<li><a href="docs/11-Registro de Testes de Usabilidade.md"> Registro de Testes de Usabilidade</a></li>
<li><a href="docs/12-Apresentação do Projeto.md"> Apresentação do Projeto</a></li>
<li><a href="docs/13-Referências.md"> Referências</a></li>
</ol>

# Código

<li><a href="src/README.md"> Código Fonte</a></li>

# Apresentação

<li><a href="presentation/README.md"> Apresentação da solução</a></li>

# Projeto Frontend (Vite + React) e Backend (.NET/C#)

Este repositório contém uma aplicação dividida em duas partes: um frontend desenvolvido com Vite e React e um backend desenvolvido com C# e .NET.

## Requisitos

Certifique-se de ter os seguintes itens instalados em sua máquina:

### Frontend:

- Node.js (versão 16 ou superior)
- Gerenciador de pacotes npm ou yarn

### Backend:

- .NET SDK (versão 6.0 ou superior)
- Banco de dados configurado (SQL Server)

## Configuração do Ambiente

### 1. Clone o repositório

```bash
git clone https://github.com/ICEI-PUC-Minas-PBR-ADS/pbr-ads-2024-2-p4-tiam-t1-208311-plano-de-mix-react.git
cd seu-repositorio
```

### 2. Configuração do Backend

#### 2.1. Acesse a pasta do backend

```bash
cd backend
```

#### 2.2. Instale as dependências do projeto

```bash
dotnet restore
```

#### 2.3. Execute as migrações do banco de dados

```bash
dotnet ef database update
```

#### 2.4. Inicie o servidor

```bash
dotnet run
```

### 3. Configuração do Frontend

#### 3.1. Acesse a pasta do frontend

```bash
cd frontend
```

#### 3.2. Instale as dependências do projeto

```bash
npm install
# ou
yarn
```

#### 3.3. Inicie o servidor de desenvolvimento

```bash
npm run dev
# ou
yarn dev
```

O frontend estará disponível em `http://localhost:5173` (ou outra porta configurada).

## Testando a Aplicação

1. Certifique-se de que o backend esteja em execução.
2. Abra o navegador e acesse o endpoint do frontend (`http://localhost:5173`).
3. Interaja com a aplicação para verificar a integração entre frontend e backend.

## Scripts Disponíveis

### Frontend:

- `npm run dev`: Inicia o servidor de desenvolvimento
- `npm run build`: Cria a versão de produção
- `npm run preview`: Serve a aplicação já construída

### Backend:

- `dotnet run`: Inicia o servidor
- `dotnet restore`: Restaura as dependências
- `dotnet build`: Constrói o projeto

