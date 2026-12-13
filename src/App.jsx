import { CssBaseline } from "@mui/material";
import { Route, Routes } from "react-router";
import { Movies, MovieInformation, Actors, Profile } from "./components";
import useStyles from "./styles"
import Navbar from "./components/Navbar/Navbar";

function App() {
  const classes = useStyles();
  return (
    <div className={classes.root}>
      <CssBaseline />
      <Navbar />
      <main className={classes.content}>
        <div className={classes.toolbar}></div>
        <Routes>
          <Route index path="/" element={<Movies />}></Route>
          <Route
            index
            path="/movies/:id"
            element={<MovieInformation />}
          ></Route>
          <Route index path="/actors" element={<Actors />}></Route>
          <Route index path="/profile" element={<Profile />}></Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
