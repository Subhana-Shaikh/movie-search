
let movieInput = document.querySelector("#movieInput");
let searchButton = document.querySelector("#searchButton");
let message = document.querySelector("#message");
let movieContainer = document.querySelector("#movieContainer");

searchButton.addEventListener("click", function() {

    let movie = movieInput.value.trim();

    // Check empty input
    if (movie === "") {
        message.innerText = "Please enter a movie name";
        movieContainer.innerHTML = "";
        return;
    }

    // Create API URL
    let url = `https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=${encodeURIComponent(movie)}`;

    message.innerText = "Loading...";
    movieContainer.innerHTML = "";

    // Fetch movie data
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Request failed");
            }
            return response.json();
        })
        .then(data => {

            if (data.Response === "False") {
                message.innerText = "Movie not found";
                return;
            }

            message.innerText = "";

            data.Search.forEach(movie => {

                let poster = movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/250x350?text=No+Poster";

                movieContainer.innerHTML += `
                    <div class="movie-card">
                        <img src="${poster}" alt="${movie.Title}">
                        <h2>${movie.Title}</h2>
                        <p>${movie.Year}</p>
                        <p>${movie.Type}</p>
                    </div>
                `;
            });

        })
        .catch(error => {
            message.innerText = "Something went wrong. Please try again.";
            console.error(error);
        });
});

