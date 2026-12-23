
import { Routes, Route, useNavigate } from "react-router";
import recruiters from "./data/recruiters.json"
import jobseekerSidebarLinks from "./data/jobseekerSidebarLinks.json"
import Companies from "./components/Companies"
import Header from "./components/Header";
import Hero from "./components/Hero";
import Jobs from "./components/Jobs"
import Resources from "./components/Resources"
import About from "./components/About"
import JobseekerDashboard from "./components/JobseekerDashboard";
import RecruiterDashboard from "./components/RecruiterDashboard";
import JobDetails from "./components/JobDetails";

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
    <div className="overflow-x-clip min-h-screen">
      <Header jobseekerSidebarLinks={jobseekerSidebarLinks} navTabs={navTabs} navigate={navigate} />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/jobs/" element={<Jobs navigate={navigate} />} />
          <Route path="/jobs/:id" element={<JobDetails recruiters={recruiters} />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/jobseeker_dashboard/*" element={<JobseekerDashboard jobseekerSidebarLinks={jobseekerSidebarLinks} navigate={navigate} />} />
          <Route path="/recruiter_dashboard/*" element={<RecruiterDashboard navigate={navigate} />} />
        </Routes>
      </main>
    </div>

  );
}

export default App