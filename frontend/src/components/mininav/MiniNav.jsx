import ThemeController from "../themecontroller/ThemeController";
import "./mininav.css";
import SearchBar from "../searchbar/SearchBar";

const MiniNav = () => {
  return (
    <div className="mininav">
      <SearchBar />
      <ThemeController />
    </div>
  );
};

export default MiniNav;