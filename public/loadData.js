const API_KEY = 'bm1IFjzEZAvTUkS4auqM6tCEp07HvQHSgBAzBEfg';




async function getWatchModeRes(name) {
    const cached = localStorage.getItem(name);
    if (cached) return JSON.parse(cached);

    const searchUrl = `https://api.watchmode.com/v1/search/?apiKey=${API_KEY}&search_field=name&search_value=${name}`;

    const response = await fetch(searchUrl);

    // ✅ Handle HTTP-level errors (INVALID API KEY)
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || "API request failed");
    }

    const data = await response.json();

    const results = data?.title_results ?? [];

    localStorage.setItem(name, JSON.stringify(results));
    return results;
}

// api.js

export async function getMoviesByName(name) {
    if (!name.trim()) return [];

    const response = await fetch(
        `/movies/search?q=${encodeURIComponent(name)}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch movies");
    }

    return response.json();
}






  