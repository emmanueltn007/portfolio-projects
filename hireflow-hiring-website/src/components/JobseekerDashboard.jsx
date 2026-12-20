import jobseekerSidebarLinks from "../data/jobseekerSidebarLinks.json"
import jobseekerTabs from "../data/jobseekerTabs.json"

function JobseekerDashboard() {
    return (
        <section className="grid grid-cols-5 gap-2 h-screen">
            <div className="col-span-1 bg-gray-400 p-2 flex flex-col gap-2">
                <h2 className="text-2xl font-bold text-white">Dashboard</h2>
                
                {/* SIDEBAR LINKS */}

                <ul className="flex flex-col gap-2">
                    {jobseekerSidebarLinks.map((link) => {
                        return (
                            <li key={link.id} className="font-bold text-gray-600 bg-white p-2 cursor-pointer rounded-sm">
                                {link.label}
                            </li>
                        )
                    })}
                </ul>
            </div>
            <div className="flex flex-col col-span-4 bg-blue-400">

                {/* TABS */}

                <ul className="grid grid-cols-3 gap-4 justify-between items-center p-2">
                    {jobseekerTabs.map((tab) => {
                        return (
                            <li key={tab.id} className="text-gray-600 bg-white font-bold cursor-pointer p-2 flex items-center justify-center rounded-sm">
                                {tab.label}
                            </li>
                        )
                    })}
                </ul>
                <div className="grid grid-cols-3 grid-rows-5 gap-2 p-2 h-full">
                    <div className="bg-white col-span-2 row-span-3 row-start-1">1</div>
                    <div className="bg-white col-span-1 row-span-3 row-start-1">2</div>
                    <div className="bg-white col-span-3 row-start-4 p-2">
                        <h4>
                        </h4>
                        <div className="grid grid-cols-2 gap-1 h-full">
                            <div className="bg-blue-300"></div>
                            <div className="bg-blue-300"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default JobseekerDashboard