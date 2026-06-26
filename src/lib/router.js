import { BrowserRouter, createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Recipes from "../pages/Recipes";
import RecipeDetails from "../pages/RecipeDetails";
import About from "../pages/About";
import FavRecipes from "../pages/FavRecipes";

const router = createBrowserRouter([
  {
    path: "",
    element: <Home />,
  },
  {
    path: "about",
    element: <About />,
  },
  {
    path: "recipes",
    element: <Recipes />,
  },
  {
    path: "recipes/:id",
    element: <RecipeDetails />,
  },{
    path:'favrecipes',
    element:<FavRecipes/>
  }
]);

export default router;
