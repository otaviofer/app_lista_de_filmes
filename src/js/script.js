const API_KEY = "506fadb0256c13349acc05dabebf9604";
const URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=pt-BR&page=1`;

fetch(URL)
  .then((response) => response.json())
  .then((json) => {
    const container = document.querySelector(".container");

    json.results.map((val) => {
      container.innerHTML += `
                <div class="tituloFilme">
                    <h3>${val.title}</h3>
                    <div class="description">${val.overview}</div>
                    <hr>
                </div>`;
    });

    // Adicionando os eventos de clique após criar os elementos
    const titulos = document.querySelectorAll(".tituloFilme");

    titulos.forEach((titulo) => {
      titulo.addEventListener("click", function () {
        const desc = this.querySelector(".description");
        const estaAberto = desc.style.display === "block";

        // FECHAR TODOS PRIMEIRO (Opcional, mas deixa o app organizado)
        document
          .querySelectorAll(".description")
          .forEach((d) => (d.style.display = "none"));

        // Se o que eu cliquei já não estava aberto, eu abro agora
        if (!estaAberto) {
          desc.style.display = "block";
        }
      });
    });
  })
  .catch((err) => console.error("Erro ao carregar filmes:", err));
