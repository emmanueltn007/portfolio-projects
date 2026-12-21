import { Routes, Route } from "react-router";
import recruiterSidebarLinks from "../data/recruiterSidebarLinks.json"
import recruiterTabs from "../data/recruiterTabs.json"
import RecruiterOverview from "./recruiter_dashboard_components/RecruiterOverview";
import JobsRecruiter from "./recruiter_dashboard_components/JobsRecruiter"
import Applicants from "./recruiter_dashboard_components/Applicants"
import Interviews from "./recruiter_dashboard_components/Interviews"
import MessagesRecruiter from "./recruiter_dashboard_components/MessagesRecruiter"
import Analytics from "./recruiter_dashboard_components/Analytics"
import Company from "./recruiter_dashboard_components/Company"
import Team from "./recruiter_dashboard_components/Team"
import SettingsRecruiter from "./recruiter_dashboard_components/SettingsRecruiter"

function RecruiterDashboard({ navigate }) {
    return (
        <section className="lg:grid lg:grid-cols-5 h-screen gap-2 p-2">
            <div className="flex flex-col gap-2 col-span-1 bg-blue-200 p-2 max-lg:hidden">
                <h2 className="text-2xl text-white font-bold">Dashboard</h2>

                <ul className="flex flex-col gap-2">
                    {recruiterSidebarLinks.map((link) => {
                        return (
                            <li onClick={() => navigate(link.path)} key={link.id} className="text-gray-600 font-bold bg-white p-2 rounded-sm cursor-pointer">
                                {link.label}
                            </li>
                        )
                    })}
                </ul>
            </div>
            <div className="flex flex-col gap-2 lg:col-span-4 bg-blue-400 p-2 h-full">
                <Routes>
                    <Route index element={<RecruiterOverview recruiterTabs={recruiterTabs} />} />
                    <Route path="/jobs_recruiter" element={<JobsRecruiter />} />
                    <Route path="/applicants" element={<Applicants />} />
                    <Route path="/interviews" element={<Interviews />} />
                    <Route path="/messages_recruiter" element={<MessagesRecruiter />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/company" element={<Company />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/settings_recruiter" element={<SettingsRecruiter />} />
                </Routes>
            </div>
        </section>
    );
}

export default RecruiterDashboard