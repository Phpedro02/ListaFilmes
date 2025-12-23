const API_URL = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=pt-BR&page=1&sort_by=popularity.desc'
const background = document.getElementById('background'); /*pega o elemento pelo id */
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

      trocarBackground(filmesAleatorios);
    }

/*Função para trocar o background a cada 5 segundos*/
function trocarBackground(filmes) {
    let index = 0
    
    
    background.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${filmes[index].backdrop_path})`;

    /* A cada 5 segundos troca o*/
    const interval = setInterval(() => {
        index = (index + 1) % filmes.length;
        background.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${filmes[index].backdrop_path})`;
    }, 5000);
}

carregarFilmes();