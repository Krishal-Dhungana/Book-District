import "./searchbar.css";
import { BiSearch } from "react-icons/bi";

const SearchBar = () => {
  return (
    <div className="searchbar">
      <input
        type="text"
        id="search"
        autoComplete="off"
        autoCorrect="off"
        placeholder="Search Books..."
      />

      <label htmlFor="search">
        <BiSearch size={30} />
      </label>
    </div>
  );
};

export default SearchBar;