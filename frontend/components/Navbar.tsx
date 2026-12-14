import SearchNotes from "./SearchNotes";
// import "./Navbar.css";
// import "tailwindcss";

interface NavbarProps {
  showSearch: boolean;
  onSearchClick: () => void;
  onSearchClose: () => void;
}

const Navbar = ({ showSearch, onSearchClick, onSearchClose }: NavbarProps) => {
  return (
    <div className="mt-5 flex w-full items-center gap-3 px-4">
      <h1 className="m-0 shrink-0 whitespace-nowrap text-2xl font-medium tracking-tight text-[#08060d] sm:text-3xl">
        AI Notes Maker
      </h1>

      <div className="min-w-0 flex-1">
        {showSearch ? (
          <SearchNotes onClose={onSearchClose} />
        ) : (
          <button
            className="w-full min-w-0 truncate rounded-full bg-[#f1f3f4] px-4 py-3 text-left text-[#5f6368] transition-colors hover:bg-[#e8eaed]"
            type="button"
            onClick={onSearchClick}
          >
            Search Your Notes...
          </button>
        )}
      </div>

      <button className="shrink-0 px-2 py-2 text-sm" type="button">
        Settings
      </button>
      <button className="shrink-0 px-2 py-2 text-sm" type="button">
        Account
      </button>
    </div>
  );
  // return (
  //   <div className="navbar">
  //     <h1>AI Notes Maker</h1>
  //     <div className="navbar-search-slot">
  //       {showSearch ? (
  //         <SearchNotes onClose={onSearchClose} />
  //       ) : (
  //         <button type="button" onClick={onSearchClick}>
  //           Search Your Notes...
  //         </button>
  //       )}
  //     </div>
  //     <button>Settings</button>
  //     <button>Account</button>
  //   </div>
  // );
  // // return (
  // //   <header className="top-navbar">
  // //     <div className="navbar-brand">
  // //       <svg className="navbar-logo" viewBox="0 0 24 24" aria-hidden="true">
  // //         <path d="M12 3a6 6 0 0 0-3.5 10.9c.9.6 1.5 1.6 1.5 2.6v.5h4v-.5c0-1 .6-2 1.5-2.6A6 6 0 0 0 12 3Z" />
  // //         <path d="M10 20h4M10.5 22h3" />
  // //       </svg>
  // //       <h1 className="main-title">AI Notes Maker</h1>
  // //     </div>

  // //     <button
  // //       className="navbar-search-button"
  // //       type="button"
  // //       onClick={onSearchClick}
  // //     >
  // //       <svg viewBox="0 0 24 24" aria-hidden="true">
  // //         <circle cx="10.8" cy="10.8" r="6.8" />
  // //         <path d="m16 16 4 4" />
  // //       </svg>
  // //       <span>Search notes...</span>
  // //     </button>

  // //     <div className="navbar-actions">
  // //       <button type="button" aria-label="Settings">
  // //         <svg viewBox="0 0 24 24" aria-hidden="true">
  // //           <circle cx="12" cy="12" r="3" />
  // //           <path d="M19 13.5a7 7 0 0 0 0-3l2-1.5-2-3.4-2.4 1a7 7 0 0 0-2-1.1L14.2 3h-4.4l-.4 2.5a7 7 0 0 0-2 1.1l-2.4-1L3 9l2 1.5a7 7 0 0 0 0 3L3 15l2 3.4 2.4-1a7 7 0 0 0 2 1.1l.4 2.5h4.4l.4-2.5a7 7 0 0 0 2-1.1l2.4 1 2-3.4Z" />
  // //         </svg>
  // //       </button>
  // //       <button type="button" aria-label="Account">
  // //         <svg viewBox="0 0 24 24" aria-hidden="true">
  // //           <circle cx="12" cy="12" r="9" />
  // //           <circle cx="12" cy="9" r="3" />
  // //           <path d="M6.5 19a6 6 0 0 1 11 0" />
  // //         </svg>
  // //       </button>
  // //     </div>
  // //   </header>
  // // );
};
export default Navbar;
