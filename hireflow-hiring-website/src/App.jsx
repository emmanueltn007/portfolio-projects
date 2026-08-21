import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router";
import Companies from "./components/Companies"
import Header from "./components/Header";
import Hero from "./components/Hero";
import Jobs from "./components/Jobs"
import Resources from "./components/Resources"
import About from "./components/About"
import SignIn from "./components/SignIn";
import RecruiterSignInPage from "./components/RecruiterSignInPage";
import JobseekerSignInPage from "./components/JobseekerSignInPage";
import Dashboard from "./components/Dashboard";

function App () {
  const [ isSignedIn, setIsSIgnedIn ] = useState(false);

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
    <div className="py-4">
      <Header navTabs={navTabs} navigate={navigate} />
      <main className="">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/sign_in" element={<SignIn navigate={navigate} />} />
          <Route path="/sign_in/recruiter_sign_in" element={<RecruiterSignInPage />} />
          <Route path="/sign_in/jobseeker_sign_in" element={<JobseekerSignInPage isSignedIn={isSignedIn} setIsSIgnedIn={setIsSIgnedIn} />} />
          <Route path="/sign_in/jobseeker_sign_in/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  );
}

export default App