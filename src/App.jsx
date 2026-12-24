import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import MainScreen from "./pages/MainScreen/MainScreen.jsx";
import { Routes, Route } from "react-router";
function App() {
  const [count, setCount] = useState(0);

  return (
    <Routes>
      <Route path="/" element={<MainScreen />} />
      <Route path="/dm" element={<MainScreen />} />
    </Routes>
  );
}

export default App;
