import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RandomStringGenerator from "./RandomStringGenarator";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/random" element={<RandomStringGenerator />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;