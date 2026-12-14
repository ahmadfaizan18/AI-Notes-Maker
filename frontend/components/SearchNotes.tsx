import { useNotesStore } from "../src/stores/useNotesStore";

export default function SearchNotes() {
  const searchQuery = useNotesStore((state) => state.searchQuery);
  const setSearchQuery = useNotesStore((state) => state.setSearchQuery);
  return (
    <>
      <div className="relative w-full">
        <input
          className="box-border w-full rounded-full border border-solid border-[#a6a6a6] bg-[#f1f3f4] px-6 py-3 pr-12 text-[#5f6368] placeholder:text-[#5f6368]"
          type="text"
          placeholder="Search Your Notes..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />

        {searchQuery && (
          <button
            type="button"
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xl leading-none text-[#5f6368]"
            onClick={() => setSearchQuery("")}
          >
            ×
          </button>
        )}
      </div>
    </>
  );
}
