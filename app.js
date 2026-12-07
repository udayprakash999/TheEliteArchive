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
  let result = await fetchAPI(trendingAPI);
  let books = result.works
  console.log(books);
}

fetchTrending(trendingDailyAPI);
fetchTrending(trendingWeeklyAPI);
fetchTrending(trendingMonthlyAPI);
