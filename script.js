const API_URL = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=pt-BR&page=1&sort_by=popularity.desc'
const background = document.getElementById('background'); /*pega o elemento pelo id */
const titulo = document.getElementById('tituloFilme');
const valorNota = document.getElementById('valorNota');
AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZmUxNjhiODIzNDE0NTcyZWJmNjk0OTg4ZTQwZGM0YyIsIm5iZiI6MTc0Njc5MTMwNi4yOTUsInN1YiI6IjY4MWRlYjhhZmFiZjZkNGJlYzAxZWVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.qaX88bSfxnmrE49DpsNuJLQEyBkqCxsmqFEc5f3vqMA'

async function carregarFilmes() {
  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${AUTH_TOKEN}`,
      'Content-Type': 'application/json',
    }
  });
  const filmes = await response.json();

  const filmesAleatorios = filmes.results
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  console.log(filmesAleatorios);
  trocarBackground(filmesAleatorios);
}

/*Função para trocar o background a cada 5 segundos*/
function trocarBackground(filmes) {
  let index = 0


  background.style.backgroundImage = `url(https://image.tmdb.org/t/p/w1280${filmes[index].backdrop_path})`;

  /* A cada 5 segundos troca o*/
  const interval = setInterval(() => {
    index = (index + 1) % filmes.length;
    background.style.backgroundImage = `url(https://image.tmdb.org/t/p/w1280${filmes[index].backdrop_path})`;
    titulo.textContent = filmes[index].title;
    console.log(filmes[index].vote_average);
    valorNota.textContent = `${filmes[index].vote_average.toFixed(1)}/10`;

  }, 5000);
}

carregarFilmes();


let page = 1;
let carregando = false;

const listaFilmes = document.getElementById('listaFilmes');


async function carregarMaisFilmes() {
  if (carregando) return;
  carregando = true;

  const response = await fetch(
    `https://api.themoviedb.org/3/discover/movie?include_adult=false&language=pt-BR&page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json',
      }
    }
  );

  const data = await response.json();

  data.results.forEach(filme => {
    if (!filme.poster_path) return;

    const div = document.createElement('div');
    div.classList.add('filme');

    div.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w300${filme.poster_path}">
      <p>${filme.title}</p>
    `;

    listaFilmes.appendChild(div);
  });

  page++;
  carregando = false;
}

// Escuta o evento de rolagem da página
window.addEventListener('scroll', () => {

  // Soma a altura visível da tela com o quanto o usuário já rolou
  const scrollAtual = window.innerHeight + window.scrollY;

  // Altura total do conteúdo da página
  const alturaTotal = document.body.offsetHeight;

  // Verifica se o usuário está a 200px ou menos do final da página
  if (scrollAtual >= alturaTotal - 200) {

    // Chama a função para carregar mais filmes (rolagem infinita)
    carregarMaisFilmes();
  }
});

carregarMaisFilmes();
