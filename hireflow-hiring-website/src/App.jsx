import { Routes, Route, useNavigate } from "react-router";
import Companies from "./components/Companies"
import Header from "./components/Header";
import Hero from "./components/Hero";
import Jobs from "./components/Jobs"
import Resources from "./components/Resources"
import About from "./components/About"

function App () {

  const navTabs = [
    {
      navName: "Jobs",
      path: "/jobs"
    },{
      navName: "Companies",
      path: "/companies"
    },{
      navName: "Resources",
      path: "/resources"
    },{
      navName: "About",
      path: "/about"
    }
  ];

  const navigate = useNavigate();

  return (
    <div className="px-16 py-4">
      <Header navTabs={navTabs} navigate={navigate} />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}

export default App