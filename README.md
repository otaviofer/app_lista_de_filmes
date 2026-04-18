# App Filmes mais assistidos

![CineJS Preview](./src/images/bg.png) 

Link do app: [App Lista de Filmes Demo](https://otaviofer.github.io/app_lista_de_filmes/)

## 📝 Sobre o Projeto
O **CineJS** é uma aplicação web que consome dados em tempo real da API do [The Movie Database (TMDB)](https://www.themoviedb.org/). O objetivo principal foi colocar em prática conceitos avançados de **AJAX**, manipulação dinâmica do **DOM** e layout responsivo com **CSS Moderno**.

O projeto apresenta os filmes mais assistidos do momento, permitindo que o usuário clique em cada card para ler a sinopse detalhada.

---

## 🚀 Tecnologias Utilizadas
* **JavaScript (ES6+):** Uso de `fetch`, `Promises`, `Async/Await` e métodos de array como `.map()`.
* **AJAX:** Comunicação assíncrona com API externa.
* **HTML5:** Estrutura semântica para melhor acessibilidade.
* **CSS3:** * **Multi-column Layout:** Para um design estilo "Masonry/Pinterest".
    * **Flexbox/Grid:** Alinhamento de componentes.
    * **Overlay Técnicas:** Filtros escuros em imagens de fundo para legibilidade.
    * **Responsividade:** Uso de `column-width` e Media Queries.

---

## 📡 Aprendizados do Módulo AJAX
Durante o desenvolvimento deste projeto, foram consolidados os seguintes conceitos:

1. **O Ciclo da Requisição:** Entender a diferença entre o antigo `XMLHttpRequest` e o moderno `Fetch API`.
2. **Tratamento de JSON:** Como extrair dados específicos (propriedade `.results`) de objetos complexos retornados por APIs.
3. **Persistência Visual:** Como lidar com o comportamento de "estiramento" do Grid vs. a independência das Colunas.
4. **UX e Estado:** Gerenciamento de exibição de conteúdo (Toggle) através do clique, manipulando o estilo `display` via JavaScript.

---

### 🔗 Link do Projeto
Você pode acessar a versão online aqui: [App Lista de Filmes Demo](https://otaviofer.github.io/app_lista_de_filmes/)