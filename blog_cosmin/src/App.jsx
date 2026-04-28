import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./App.css";
import Blog from "./components/Blog/blog";
import Homepage from "./components/Homepage/homepage.jsx";
import Layout from "./components/Layouts/Layout.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/blog/:id" element={<Blog />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </>
  );
}

export default App;
