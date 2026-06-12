"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { Result } from "./type";
import { Movie } from "./movie";
import { searchMovie } from "@/lib/actions";

export function Search() {
  const [query, setQuery] = useState<string>("");
  const [movies, setMovies] = useState<Result[]>([]);

  const searchMovies = async (e: any) => {
    e.preventDefault();

    if (!query) return;

    const results = await searchMovie(query);

    console.log("TMDB Data:", results);
    setMovies(results);
  };
  return (
    <>
      <div className="w-md mx-auto">
        <form onSubmit={searchMovies} className="flex gap-2 my-8">
          <Input
            type="text"
            placeholder="Search for a moogle..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button type="submit">Search</Button>
        </form>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-4 pb-10">
        {movies?.map((movie) => (
          <Movie key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
}
