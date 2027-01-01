import AppRoute from "./routes/AppRoute";
import Navbar from "./components/nav/Navbar";
import MiniNav from "./components/mininav/MiniNav";


const App = () => {


  return (
    <>
      <Navbar  />
      <MiniNav  />
      <AppRoute />
    </>
  );
};

export default App;