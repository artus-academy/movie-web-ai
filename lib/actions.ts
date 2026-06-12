"use server";

export async function searchMovie(query: string) {
  const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${process.env.TMDB_API}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.results ?? [];
  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
}
