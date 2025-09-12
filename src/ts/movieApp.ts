import { movieSort } from "./functions";
import { IMovie } from "./models/Movie";
import { getData } from "./services/movieService";

let movies: IMovie[] = [];

export const init = () => {
 const searchForm = (document.getElementById('searchForm') as HTMLFormElement).addEventListener('submit', (e: SubmitEvent) => {
    e.preventDefault()
    handleSubmit()
  });
  
  const sortOrder = (document.getElementById('sortOrder') as HTMLSelectElement).addEventListener('change', () => {
    const container = document.getElementById('movie-container') as HTMLDivElement
    container.innerHTML = ''

    const sortSelect = document.getElementById("sortOrder") as HTMLSelectElement;
    const isDescending = sortSelect.value === "desc";

    movies = movieSort([...movies], isDescending);

    createHtml(movies, container)
  })

};
export async function handleSubmit() {
  let searchText = (document.getElementById("searchText") as HTMLInputElement)
    .value;

  let container: HTMLDivElement = document.getElementById(
    "movie-container"
  ) as HTMLDivElement;
  container.innerHTML = "";

  try {
    movies = await getData(searchText);

    if (movies.length > 0) {
      const sortSelect = document.getElementById("sortOrder") as HTMLSelectElement;
      movies = movieSort(movies, true);

      const wantDesc = (document.getElementById('sortOrder') as HTMLSelectElement).value === "desc";
      const invertedDesc = !wantDesc;
      movies = movieSort([...movies], invertedDesc);
      createHtml(movies, container);
    } else {
      displayNoResult(container);
    }
  } catch {
    displayNoResult(container);
  }
}

export const createHtml = (movies: IMovie[], container: HTMLDivElement) => {
  
  for (let i = 0; i < movies.length; i++) {
    let movie = document.createElement("div");
    let title = document.createElement("h3");
    let img = document.createElement("img");

    movie.classList.add("movie");
    title.innerHTML = movies[i].Title;
    img.src = movies[i].Poster;
    img.alt = movies[i].Title;

    movie.appendChild(title);
    movie.appendChild(img);

    container.appendChild(movie);
  }
};
console.log((document.getElementById('sortOrder') as HTMLSelectElement).value === 'desc');

export const displayNoResult = (container: HTMLDivElement) => {
  let noMessage = document.createElement("p");

  noMessage.innerHTML = "Inga sökresultat att visa";

  container.appendChild(noMessage);
};
