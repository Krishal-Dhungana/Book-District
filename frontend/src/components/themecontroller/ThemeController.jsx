import "./themecontroller.css";
import { useState } from "react";

const ThemeController = () => {
  const [isDay, setIsDay] = useState(true);

  const changeTheme = () => {
    setIsDay((prev) => !prev);

    document.body.classList.toggle("night-theme");
  };

  return (
    <div className="theme-controller">
      <span>Day</span>

      <div className="outerbox">
        <div
          className="innerbox"
          onClick={changeTheme}
          style={{
            left: isDay ? "10%" : "60%",
          }}
        ></div>
      </div>

      <span>Night</span>
    </div>
  );
};

export default ThemeController;