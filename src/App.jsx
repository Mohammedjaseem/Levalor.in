import { BrowserRouter, Routes, Route } from "react-router-dom";
import Spinner from "./components/shared/Spinner";
import Toaster from "./components/shared/Toaster";
import ThemeProvider from "./components/ui/ThemeProvider";
import UserRoute from "./routes/UserRoute";

function App() {
  return (
    <BrowserRouter>
      <Spinner />
      <Toaster />
      <ThemeProvider>
        <Routes>
          <Route path={"/*"} element={<UserRoute />} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
