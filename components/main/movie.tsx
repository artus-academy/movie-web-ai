import Image from "next/image";
import { Star } from "lucide-react";
import type { Result } from "@/components/main/type";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const posterBase = "https://image.tmdb.org/t/p/w500";

export function Movie({ movie }: { movie: Result }) {
  const year = movie.release_date?.slice(0, 4);
  const hasPoster =
    movie.poster_path !== null && movie.poster_path !== undefined;

  return (
    <Card className="group overflow-hidden">
      <div className="relative aspect-2/3 bg-muted overflow-hidden">
        {hasPoster ? (
          <Image
            src={`${posterBase}${movie.poster_path}`}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground p-4 text-center text-sm">
            No poster
          </div>
        )}

        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Star className="size-3 fill-current" />
            {movie.vote_average?.toFixed(1)}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 space-y-1">
        <h3 className="font-semibold text-sm leading-tight line-clamp-2">
          {movie.title}
        </h3>
        {year && <p className="text-xs text-muted-foreground">{year}</p>}
        {movie.overview && (
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {movie.overview}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
