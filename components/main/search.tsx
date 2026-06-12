"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { Result } from "./type";
import { Movie } from "./movie";

export function Search() {
  const [query, setQuery] = useState<string>("");
  const [movies, setMovies] = useState<Result[]>([]);

  const searchMovies = async (e: any) => {
    e.preventDefault();

    // if nothing is search return as it is
    if (!query) return;

    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${process.env.NEXT_PUBLIC_TMDB_API}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      console.log("TMDB Data:", data); // Check your browser console to see the raw data!
      setMovies(data.results); // Save the array of movies to your state
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  return (
    <>
      <form onSubmit={searchMovies} className="flex gap-2 my-8">
        <Input
          type="text"
          placeholder="Search for a moogle..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit">Search</Button>
      </form>
      <div className="flex flex-col gap-4">
        {movies.map((movie) => (
          <Movie movie={movie} />
        ))}
      </div>
    </>
  );
}
