const searchTextEle = document.getElementById('searchText');
const searchBtn = document.getElementById('searchBtn');
const tableBody = document.querySelector('.tableBody');

let searchText = "";
let isLoading = false;

searchTextEle.addEventListener('input', (event) => {
    searchText = event.target.value;
    syncButtonState();
});

export function syncButtonState() {
    searchBtn.disabled = !searchTextEle.value.trim();
}

export function updateTableHeaders(headers) {
    const thElements = document.querySelectorAll("thead th");
  
    thElements.forEach((th, index) => {
      th.innerText = headers[index] ?? th.innerText;
    });
}

export function renderDataRows(data) {
    tableBody.innerHTML = "";

    const fragment = document.createDocumentFragment();

    data.forEach(({ id, name, type, year }) => {
        const tr = document.createElement('tr');

        tr.appendChild(document.createElement('td')).innerText = id;
        tr.appendChild(document.createElement('td')).innerText = name;
        tr.appendChild(document.createElement('td')).innerText = year ?? '-';
        tr.appendChild(document.createElement('td')).innerText = type;

        fragment.appendChild(tr);
    });

    tableBody.appendChild(fragment);
}

export function renderStatusRow(message) {
    tableBody.innerHTML = "";

    const tr = document.createElement("tr");
    const td = document.createElement("td");

    td.colSpan = 4;
    td.style.textAlign = "center";
    td.innerText = message;

    tr.appendChild(td);
    tableBody.appendChild(tr);
}

searchBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    if (isLoading) return;
    isLoading = true;
    searchBtn.disabled = true;

    renderStatusRow("Data loading...");

    try {
        const res = await getWatchModeRes(searchText);

        if (res.length === 0) {
            renderStatusRow("No data found...");
        } else {
            renderDataRows(res);
        }
    } catch (e) {
        renderStatusRow(e.message || "Something went wrong");
    } finally {
        isLoading = false;
        syncButtonState();
    }
});

syncButtonState();

export function renderMovies(movies) {
    tableBody.innerHTML = "";

    const fragment = document.createDocumentFragment();

    movies.forEach(({ title, overview, genres, production_companies }) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${title ?? "-"}</td>
          <td>${overview}</td>
          <td>${genres ?? "-"}</td>
          <td>${production_companies}</td>
        `;

        fragment.appendChild(tr);
    });

    tableBody.appendChild(fragment);
}
