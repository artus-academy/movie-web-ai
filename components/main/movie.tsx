import type { Result } from "@/components/main/type";

export function Movie({ movie }: { movie: Result }) {
  return (
    <div key={movie.id} className="border p-4 rounded bg-gray-100 text-black">
      <h3 className="font-bold">{movie.title}</h3>
      <p>Release Date: {movie.release_date}</p>
      <p className="text-sm mt-2">{movie.overview}</p>
    </div>
  );
}
