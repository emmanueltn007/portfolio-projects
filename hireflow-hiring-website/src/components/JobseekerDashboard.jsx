import { Route } from "react-router";
import { Routes } from "react-router";
import jobseekerSidebarLinks from "../data/jobseekerSidebarLinks.json"
import recruiters from "../data/recruiters.json"
import Jobs from "./Jobs";
import jobseekerTabs from "../data/jobseekerTabs.json"
import JobseekerOverview from "./jobseeker_dashboard_components/JobseekerOverview";
import SavedJobs from "./jobseeker_dashboard_components/SavedJobs"
import Applications from "./jobseeker_dashboard_components/Applications"
import Recommended from "./jobseeker_dashboard_components/Recommended"
import Messages from "./jobseeker_dashboard_components/Messages"
import Resume from "./jobseeker_dashboard_components/Resume"
import JobAlerts from "./jobseeker_dashboard_components/JobAlerts"
import MyProfile from "./jobseeker_dashboard_components/MyProfile"
import Settings from "./jobseeker_dashboard_components/Settings"


function JobseekerDashboard({ navigate }) {

    return (
        <section className="lg:grid lg:grid-cols-5 gap-2 min-h-screen">
            <div className="col-span-1 col-end-2 bg-green-800 p-2 lg:flex flex-col gap-2 hidden sticky top-16 self-start overflow-y-auto h-[calc(100vh-4rem)]">
                <h2 className="text-2xl font-bold text-white">Dashboard</h2>

                {/* SIDEBAR LINKS */}

                <ul className="flex flex-col gap-2">
                    {jobseekerSidebarLinks.map((link) => {
                        return (
                            <li onClick={() => navigate(link.path)} key={link.id} className="flex items-center gap-2 font-bold text-green-950 bg-white 1 p-2 cursor-pointer rounded-sm">
                                <img className="w-6" src={link.icons} alt={`${link.label} icon`} />
                                {link.label}
                            </li>
                        )
                    })}
                </ul>
            </div>

            {/* ROUTES */}

            <div className="flex flex-col col-span-4 col-start-2">
                <Routes>
                    <Route index element={<JobseekerOverview jobseekerTabs={jobseekerTabs} recruiters={recruiters} />} />
                    <Route path="/find_jobs" element={<Jobs />} />
                    <Route path="/saved_jobs" element={<SavedJobs recruiters={recruiters} />} />
                    <Route path="/applications" element={<Applications />} />
                    <Route path="/recommended" element={<Recommended />} />
                    <Route path="/messages" element={<Messages />} />
                    <Route path="/resume" element={<Resume />} />
                    <Route path="/job_alerts" element={<JobAlerts />} />
                    <Route path="/my_profile" element={<MyProfile />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </div>

        </section>
    );
}

export default JobseekerDashboard