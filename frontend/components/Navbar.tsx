import SearchNotes from "./SearchNotes";
// import { useNotesStore } from "../src/stores/useNotesStore";

const Navbar = () => {
  // const searchQuery = useNotesStore((state) => state.searchQuery);
  // const { setSearchQuery } = useNotesStore();

  return (
    <div className="mt-5 flex w-full items-center gap-3 px-4">
      <h1 className="m-0! shrink-0 whitespace-nowrap text-2xl font-medium tracking-tight text-[#08060d] sm:text-3xl">
        AI Notes Maker
      </h1>

      <div className="min-w-0 flex-1">
          <SearchNotes/>
      </div>

      <button className="shrink-0 px-2 py-2 text-sm" type="button">
        Settings
      </button>
      <button className="shrink-0 px-2 py-2 text-sm" type="button">
        Account
      </button>
    </div>
  );
};
export default Navbar;
