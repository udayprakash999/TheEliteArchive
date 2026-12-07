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

async function fetchTrending(trendingAPI) {
  trendingContainer.innerHTML = ``;
  let result = await fetchAPI(trendingAPI);
  let books = result.works;
  books.forEach((book) => {
    const bookCard = generateBookCard(book);
    trendingContainer.appendChild(bookCard);
  });
}

fetchTrending(trendingDailyAPI);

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
