import Button from "../ui/Button";
import { FaHome } from "react-icons/fa";
import { Search } from "lucide-react";

export default function SearchBox() {
  return (
    <div className="mt-10 w-full max-w-2xl rounded-full border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-2xl transition-all hover:bg-white/15 focus-within:bg-white/20 focus-within:border-white/30">
      <div className="flex flex-col gap-2 sm:flex-row items-center w-full">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/70 size-5" />
          <input
            type="text"
            placeholder="Search city, neighborhood, or zip..."
            className="h-14 w-full rounded-full bg-transparent pl-12 pr-4 text-white placeholder:text-white/60 outline-none transition text-lg"
          />
        </div>
        <Button variant="primary" className="w-full sm:w-auto rounded-full px-8 h-12 text-base font-semibold shadow-[0_0_20px_rgba(79,70,229,0.4)]">
          Search
        </Button>
      </div>
    </div>
  );
}
