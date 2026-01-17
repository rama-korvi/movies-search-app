const searchInput = document.getElementById("searchText");
const searchBtn = document.getElementById("searchBtn");
const searchForm = document.getElementById("searchForm");
const tableBody = document.querySelector(".tableBody");

let currentMovies = [];
let isLoading = false;
let sortDirection = 1; // 1 = ASC, -1 = DESC

// ---------------- API ----------------
async function getMoviesByName(name) {
  if (!name.trim()) return [];

  const response = await fetch(
    `/movies/search?q=${encodeURIComponent(name)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  return response.json();
}

// ---------------- DOM ----------------
function renderStatusRow(message) {
  tableBody.innerHTML = `
    <tr>
      <td colspan="3" style="text-align:center">${message}</td>
    </tr>
  `;
}

function renderDataRows(movies) {
  tableBody.innerHTML = "";

  const fragment = document.createDocumentFragment();

  movies.forEach(({ title, overview, genres ,production_companies}) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${title}</td>
      <td>${overview}</td>
      <td>${genres}</td>
      <td>${production_companies}</td>
    `;

    fragment.appendChild(tr);
  });

  tableBody.appendChild(fragment);
}

// ---------------- SEARCH ----------------
searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isLoading) return;

  const query = searchInput.value.trim();
  if (!query) return;

  isLoading = true;
  searchBtn.disabled = true;
  renderStatusRow("Loading...");

  try {
    const movies = await getMoviesByName(query);
    currentMovies = movies;

    if (movies.length === 0) {
      renderStatusRow("No data found");
    } else {
      renderDataRows(currentMovies);
    }
  } catch (err) {
    renderStatusRow(err.message);
  } finally {
    isLoading = false;
    searchBtn.disabled = false;
  }
});

// ---------------- SORTING ----------------
document.querySelectorAll("thead th[data-sort]").forEach(th => {
  th.addEventListener("click", () => {
    const field = th.dataset.sort;
    sortDirection *= -1;

    currentMovies.sort((a, b) => {
      const valA = a[field] ?? "";
      const valB = b[field] ?? "";

      if (typeof valA === "number" && typeof valB === "number") {
        return (valA - valB) * sortDirection;
      }

      return valA
        .toString()
        .localeCompare(valB.toString()) * sortDirection;
    });

    renderDataRows(currentMovies);
  });
});
