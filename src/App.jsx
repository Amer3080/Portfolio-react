import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MasterLayout from "./Components/MasterLayout/MasterLayout";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Skills from "./Components/Skills/Skills";
import Experience from "./Components/Experience/Experience";
import Work from "./Components/Work/Work";
import NotFound from "./Components/NotFound/NotFound";

function App() {
  const rotes = createBrowserRouter([
    {
      path: "/",
      errorElement: <NotFound />,
      element: <MasterLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "home",
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "skills",
          element: <Skills />,
        },
        {
          path: "experience",
          element: <Experience />,
        },
        {
          path: "work",
          element: <Work />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={rotes}>
        <MasterLayout />
      </RouterProvider>
    </>
  );
}

export default App;
