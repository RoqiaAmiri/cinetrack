console.log("JavaScript is working!");

// TRENDING MOVIEs

let trendingMovies = [
  {
    title: "King the Land",
    genre: "Romantic Comedy",
    year: 2023,
    rating: 8.2,
    picture: "images/King the Land.jpg",
    description: "A romantic comedy Korean drama."
  },
  {
    title: "Zootopia",
    genre: "Animation, Comedy",
    year: 2016,
    rating: 8.0,
    picture: "images/Zootopia (2016) (1).jpg",
    description: "A rabbit police officer solves a mystery in a city of animals."
  },
  {
    title: "Bajirao Mastani",
    genre: "Historical, Romance",
    year: 2015,
    rating: 7.3,
    picture: "images/Bajirao Mastani - Ranveer Singh, Deepika Padukone… (1).jpg",
    description: "A historical love story about Bajirao and Mastani."
  },
  {
    title: "Maleficent",
    genre: "Fantasy, Adventure",
    year: 2014,
    rating: 6.9,
    picture: "images/Maleficent_.jpg",
    description: "The story of a powerful fairy."
  }
];
// BOLLYWOOD MOVIES

let bollywoodMovies = [
  {
    title: "Dilwale",
    genre: "Action, Romance",
    year: 2015,
    rating: 5.2,
    picture: "images/Dilwale.jpg",
    description: "A love story between two people from rival families."
  },
  {
    title: "Jodhaa Akbar",
    genre: "Historical, Romance",
    year: 2008,
    rating: 7.5,
    picture: "images/Jodhaa Akbar (2008).jpg",
    description: "A historical story about an emperor and a princess."
  },
 {
  title: "3 Idiots",
  genre: "Comedy, Drama",
  year: 2009,
  rating: 8.4,
  picture: "images/Bollywood at its best_   One of the best movies of….jpg",
  description: "Three college friends experience funny and difficult moments while studying engineering. Their friendship teaches them to follow their dreams and enjoy learning instead of only chasing success."
},
  {
    title: "Ae Dil Hai Mushkil",
    genre: "Romance, Drama",
    year: 2016,
    rating: 5.8,
    picture: "images/Ae Dil Hai Mushkil.jpg",
    description: "A story about love and friendship."
  },
  {
    title: "Krrish 3",
    genre: "Action, Sci-Fi",
    year: 2013,
    rating: 5.3,
    picture: "images/krrish 3.jpg",
    description: "A superhero fights against a dangerous enemy."
  }
];

// HOLLYWOOD MOVIES


let hollywoodMovies = [
  {
    title: "Titanic",
    genre: "Romance, Drama",
    year: 1997,
    rating: 7.9,
    picture: "images/TITANIC.jpg",
    description: "A love story aboard the famous Titanic ship."
  },
  {
  title: "Baywatch",
  genre: "Action, Comedy",
  year: 2017,
  rating: 5.5,
  picture: "images/502503270913499161.jpg",
  description: "A dedicated lifeguard and his new partner work together to protect their beach and stop a dangerous criminal plan."
},
  {
  title: "Me Before You",
  genre: "Romance, Drama",
  year: 2016,
  rating: 7.4,
  picture: "images/843862048921823836.jpg",
  description: "A young woman becomes a caregiver for a wealthy man who has a disability. As they spend time together, they change each other's lives."
},
  {
    title: "The Karate Kid",
    genre: "Drama, Sport",
    year: 2010,
    rating: 6.2,
    picture: "images/_The Karate Kid_ remake is the movie Josh, Stella….jpg",
    description: "A young boy learns martial arts."
  },
  {
    title: "Jumanji",
    genre: "Adventure, Comedy",
    year: 2017,
    rating: 6.9,
    picture: "images/The gang's all here in the new poster for Jumanji____.jpg",
    description: "Friends enter a mysterious game."
  }
];


// OTHER MOVIES

let otherMovies = [
  {
    title: "Jujo Kaisen",
    genre: "Action, Dark Fantasy, SuperNatural",
    year: 2020,
    rating: 8.5,
    picture: "images/🌀 Gojo 4k HD Poster _ Prinatble.jpg",
    description: "Yuji Itadori joins a school of jujutsu sorcerers to fight dangerous curses. Satoru Gojo is one of his powerful teachers."},
  {
    title: "Tangled",
    genre: "Animation, Adventure, Comedy, Fantasy, Musical",
    year: 2010,
    rating: 7.7,
    picture: "images/1092122978534909350.jpg",
    description: "Rapunzel ia a young girl witj magical long hair who has spent whole of her life in a tower, ut wants to discover the world."
  },
  {
    title: "Twenty Five Twenty One",
    genre: "Romance, Drama",
    year: 2022,
    rating: 8.6,
    picture: "images/Twenty Five Twenty One.jpg",
    description: "A story about youth, friendship and dreams."
  },
  {
    title: "Queen of Tears",
    genre: "Romance, Drama",
    year: 2024,
    rating: 8.2,
    picture: "images/Poster Queen of Tears - Rainha das Lágrimas - K-Drama - Séries.jpg",
    description: "A married couple faces challenges."
  },
  {
    title: "Moana",
    genre: "Animation, Adventure, Fantasy, Musical",
    year: 2016,
    rating: 7.6,
    picture: "images/download (1).jpg",
    description: "Moana is a brave young girl who travels across the ocean to save hwer island.."
  }
];

// CREATE MOVIE CARDS

function displayCards(movies, elementId) {

  let movieCards = "";

  for (let i = 0; i < movies.length; i = i + 1) {

    let {
      title: movieTitle,
      genre: movieGenre,
      year: releaseYear,
      rating: movieRating,
      picture: moviePicture,
      description: movieDescription
    } = movies[i];

    movieCards += `
      <article class="card">
        <img src="${moviePicture}" alt="${movieTitle}">
        <div class="info90">
          <span>${movieGenre}</span>
          <h3>${movieTitle}</h3>
          <p>${movieDescription}</p>
        </div>
      </article>`
    ;
  }

  let targetElement = document.getElementById(elementId);

  if (targetElement === null) {
    console.log("Element not found: " + elementId);
    return;
  }

  targetElement.innerHTML = movieCards;
}

// DISPLAY ALL MOVIEIS

function showAllMovies() {

  displayCards(trendingMovies, "trending-cards");

  displayCards(bollywoodMovies, "bollywood-cards");

  displayCards(hollywoodMovies, "hollywood-cards");

  displayCards(otherMovies, "others-cards");
}

showAllMovies();

// ==============================
// 7. SEARCH MOVIES
// ==============================

let searchInput = document.querySelector(".search");

// Get the original sections
let originalSections = document.querySelectorAll(
  ".lookaway, .info, .nono, .cards"
);

// Create search results container
let searchResults = document.createElement("div");

searchResults.id = "search-results";
searchResults.className = "cards";
searchResults.style.display = "none";

// Put search results below the top section
let topSection = document.querySelector(".top");

if (topSection !== null) {
  topSection.insertAdjacentElement("afterend", searchResults);
}

if (searchInput !== null) {

  searchInput.addEventListener("input", function() {

    let searchText = searchInput.value.toLowerCase();

    // If search is empty
    if (searchText === "") {

      originalSections.forEach(function(section) {
        section.style.display = "";
      });

      searchResults.style.display = "none";
      searchResults.innerHTML = "";

      return;
    }

    // Hide Today's Pick and movie sections
    originalSections.forEach(function(section) {
      section.style.display = "none";
    });

    // Show search results
    searchResults.style.display = "";

    // Combine all movies
    let allMovies = trendingMovies.concat(
      bollywoodMovies,
      hollywoodMovies,
      otherMovies
    );

    // Find matching movies
    let foundMovies = allMovies.filter(function(movie) {
      return movie.title.toLowerCase().includes(searchText);
    });

    // Display results
    if (foundMovies.length === 0) {

      searchResults.innerHTML = "<p>No movies found!</p>";

    } else {

      displayCards(foundMovies, "search-results");

    }

  });

}
// Creat a new movie object that includes:
// -Title
// - Genre
// - Year
// - Rating
// - Picture
// - Discription

// push and add this new moviw to the movies Array. 
// i will push this movie to trending movies...
//  END🙌

let newMovie = {
    title: "Dear Zindagi",
    genre: "Drama, Romance",
    year: 2016,
    rating: 7.4,
    picture: "images/Dear Zindagi (2016).jpg",
    description: "A young woman learns about life and happiness."
  };

  trendingMovies.push(newMovie);
  displayCards(trendingMovies, "trending-movies");



