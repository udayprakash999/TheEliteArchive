async function fetchAPI(api) {
  try {
    let response = await fetch(api);
    if (!response.ok) {
      return "Not OK";
    }
    let data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}

// variables
const trendingContainer = document.getElementById("trendingContainer");

// api endpoints
const trendingDailyAPI = `https://openlibrary.org/trending/daily.json?limit=20`;
const trendingWeeklyAPI = `https://openlibrary.org/trending/weekly.json?limit=20`;
const trendingMonthlyAPI = `https://openlibrary.org/trending/monthly.json?limit=20`;

// trending section
const trendingBtns = document.querySelectorAll(".trendingBtn");
trendingBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    trendingBtns.forEach((btn) => {
      btn.classList.remove("active");
    });
    const tag = btn.dataset.tag;
    if (tag === "weekly") {
      btn.classList.add("active");
      fetchTrending(trendingWeeklyAPI);
    }
    if (tag === "monthly") {
      btn.classList.add("active");
      fetchTrending(trendingMonthlyAPI);
    }
    if (tag === "daily") {
      btn.classList.add("active");
      fetchTrending(trendingDailyAPI);
    }
  });
});
fetchTrending(trendingDailyAPI);
async function fetchTrending(trendingAPI) {
  trendingContainer.innerHTML = ``;
  const result = await fetchAPI(trendingAPI);
  const books = result.works;
  books.forEach((book) => {
    const bookCard = generateBookCard(book);
    trendingContainer.appendChild(bookCard);
  });
}

// Genere Section
async function fetchGenere(genere) {
  const genereAPI = `https://openlibrary.org/subjects/${genere}.json?limit=20`;
  const result = await fetchAPI(genereAPI);
  const books = result.works;
  console.log(books);
}
fetchGenere("comedy")
// Book Card UI

function generateBookCard(data) {
  const title = data.title;
  const author = data.author_name;
  const year = data.first_publish_year;
  const bookCover = getCoverImage(data.cover_i);
  const bookCard = document.createElement("div");
  bookCard.classList.add("bookCard");
  bookCard.innerHTML = `
    <div class="bookCover">
        <img src="${bookCover}" alt="" />
        <div class="bookOverlay">
            <div class="bookYearBadge">${year}</div>
        </div>
    </div>
    <div class="bookInfo">
        <h4>${title}</h4>
        <h6>${author}</h6>
    </div>`;
  return bookCard;
}
function getCoverImage(id) {
  const imgURL = `https://covers.openlibrary.org/b/id/${id}-L.jpg`;
  return imgURL;
}
