import { useState, useEffect } from "react";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

type Route = "home" | "not-found";

function getRouteFromPath(path: string): Route {
  if (path === "/" || path === "" || path === "/home") {
    return "home";
  }
  return "not-found";
}

function App() {
  const [route, setRoute] = useState<Route>(getRouteFromPath(window.location.pathname));

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || "/";
      setRoute(getRouteFromPath(hash));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (route === "not-found") {
    return <NotFoundPage />;
  }

  return <HomePage />;
}

export default App;
