import { Routes, Route } from "react-router-dom";
import UserProfile from "./pages/UserProfile";
import Home from "./pages/Home";
import RedirectIfLoggedIn from "./utils/RedirectRoutes";
import Login from "./components/Login";
function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RedirectIfLoggedIn>
              <Home />
            </RedirectIfLoggedIn>
          }
        />
        <Route
          path="/profile"
          element={
            <RedirectIfLoggedIn>
              <UserProfile />
            </RedirectIfLoggedIn>
          }
        />
      </Routes>
    </>
  );
}

export default App;
