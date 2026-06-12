import { Search } from "@/components/main/search";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col pt-10 min-h-svh">
      <div className="w-md mx-auto">
        <Image
          src="/logo.png"
          alt="Moogle"
          width={350}
          height={350}
          className="w-full"
          loading="eager"
        />
      </div>
      <Search />
    </div>
  );
}
