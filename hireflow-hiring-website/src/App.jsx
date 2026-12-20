
import { Routes, Route, useNavigate } from "react-router";
import Companies from "./components/Companies"
import Header from "./components/Header";
import Hero from "./components/Hero";
import Jobs from "./components/Jobs"
import Resources from "./components/Resources"
import About from "./components/About"
// import { useEffect, useState } from "react";
import JobseekerDashboard from "./components/JobseekerDashboard";
import RecruiterDashboard from "./components/RecruiterDashboard";

// function App () {
//   const [ recruitersList, setRecruitersList ] = useState([]);
//   const [ loading, setLoading ] = useState(true);



//   useEffect(() => {
//    const fetchRecruiters = async () => {
//     try {
//       const response = await fetch("./data/recruiters.json");
//       if(!response.ok) throw new Error("Failed to fetch");
//       const data = await response.json();
//       setRecruitersList(data);

//       console.log(recruitersList);
//     }
//     catch (err) {
//       console.error(err)
//     }
//     finally {
//       setLoading(false);
//     }
//    }

//    fetchRecruiters();

//   }, []);

//   console.log("Checking 2")

//   return (
//     <div className="py-4">
//       <Header navTabs={navTabs} navigate={navigate} />
//       <main className="">
//         <Routes>
//           <Route path="/" element={<Hero />} />
//           <Route path="/jobs" element={<Jobs recruitersList={recruitersList} loading={loading} />} />
//           <Route path="/companies" element={<Companies />} />
//           <Route path="/resources" element={<Resources />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/sign_in" element={<SignIn navigate={navigate} />} />
//           <Route path="/sign_in/recruiter_sign_in" element={<RecruiterSignInPage />} />
//           <Route path="/sign_in/jobseeker_sign_in" element={<JobseekerSignInPage />} />
//           <Route path="/sign_in/jobseeker_sign_in/dashboard" element={<JobseekerDashboard />} />
//           <Route path="/sign_in/recruiter_sign_in/dashboard" element={<RecruiterDashboard />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App

function App() {

  const navTabs = [
    {
      navName: "Jobs",
      path: "/jobs"
    }, {
      navName: "Companies",
      path: "/companies"
    }, {
      navName: "Resources",
      path: "/resources"
    }, {
      navName: "About",
      path: "/about"
    }
  ];

  const navigate = useNavigate();

  return (
    <div className="overflow-x-hidden h-screen">
      <Header navTabs={navTabs} navigate={navigate} />
      <main>
        {/* <JobseekerDashboard /> */}
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/jobseeker_dashboard" element={<JobseekerDashboard />} />
          <Route path="/recruiter_dashboard" element={<RecruiterDashboard />} />
        </Routes>
      </main>
    </div>

  );
}

export default App