import { Search } from "@/components/main/search";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col w-md mx-auto pt-40 h-svh">
      <Image
        src="/logo.png"
        alt="Moogle"
        width={350}
        height={350}
        className="w-full"
      />
      <Search />
    </div>
  );
}
