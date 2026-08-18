# 🛡️ Sistema de Autenticação | Node.js & EJS

> **Status:** Em Desenvolvimento 🚧
> Uma aplicação web focada em rotas seguras, renderização no servidor e gerenciamento de formulários utilizando arquitetura MVC.

---

## 💻 Sobre o Projeto

Este projeto é um sistema de autenticação base focado na estrutura de roteamento e renderização de views no lado do servidor (SSR). O objetivo principal é criar um fluxo de navegação fluido e seguro entre as telas de **Login** e **Recuperação de Senha**, processando dados de formulários (`POST`) e devolvendo validações visuais dinâmicas para o usuário.

O layout conta com um design unificado *Dark/Tech* (com elementos Cyberpunk e Neon), gerenciado de forma centralizada para garantir consistência visual em toda a aplicação.

---

## 🛠️ Tecnologias Embarcadas

O projeto foi construído utilizando as seguintes ferramentas:

*   **[Node.js](https://nodejs.org/):** Ambiente de execução JavaScript no servidor.
*   **[Express](https://expressjs.com/):** Framework minimalista para Node.js, responsável por gerenciar as rotas (`GET`, `POST`) e facilitar o fluxo de requisições HTTP.
*   **[EJS (Embedded JavaScript)](https://ejs.co/):** Motor de templates (Template Engine) que permite inserir variáveis e lógicas de programação (`if/else`) diretamente no HTML, gerando páginas dinâmicas antes de enviá-las ao navegador.
*   **express-ejs-layouts:** Middleware que permite criar um arquivo de layout base (`layout.ejs`), evitando a repetição de tags como `<head>`, `<nav>` e `<body>` em todas as telas.

---

## ⚙️ Como a Arquitetura Funciona

O projeto segue um padrão de organização modular, dividindo responsabilidades:

1.  **Rotas (Routes):** 
    Arquivos responsáveis por escutar as requisições do usuário (ex: quando ele acessa `/` ou clica em "Enviar" no `/esqueciSenha`). As rotas não processam a lógica, apenas direcionam o tráfego para os Controllers.
    
2.  **Controladores (Controllers):** 
    O "cérebro" do sistema. A classe `AutenticarController` recebe os dados enviados pelos formulários (`req.body`), realiza as verificações de regra de negócio (ex: verificar se o e-mail bate com `admin@unoeste.com`) e decide qual tela renderizar como resposta (`res.render`).

3.  **Visualizações (Views):** 
    Arquivos `.ejs` que formam a interface do usuário. 
    *   O `layout.ejs` funciona como a casca do site (Background, Navbar).
    *   As views filhas (`login.ejs`, `esqueciSenha.ejs`) são injetadas dinamicamente através da tag `<%- body %>`.
    *   Tags lógicas do EJS (`<% if (...) %>`) leem as variáveis enviadas pelo Controller para exibir alertas de Sucesso/Erro.

---

## 🚀 Rodando o Projeto Localmente

**1. Clone o repositório**
```bash
git clone [https://github.com/SeuUsuario/NomeDoRepositorio.git](https://github.com/SeuUsuario/NomeDoRepositorio.git)
