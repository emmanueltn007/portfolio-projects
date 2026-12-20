import jobseekerSidebarLinks from "../data/jobseekerSidebarLinks.json"
import jobseekerTabs from "../data/jobseekerTabs.json"

function JobseekerDashboard() {
    return (
        <section className="lg:grid lg:grid-cols-5 gap-2 h-screen">
            <div className="col-span-1 col-end-2 bg-gray-400 p-2 lg:flex flex-col gap-2 hidden">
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
            <div className="flex flex-col col-span-4 col-start-2 bg-blue-400 h-full">

                {/* TABS */}

                <ul className="grid grid-cols-2 max-md:grid-rows-2 lg:grid-cols-3 gap-4 justify-between items-center p-2">
                    {jobseekerTabs.map((tab) => {
                        return (
                            <li key={tab.id} className={`text-gray-600 bg-white font-bold cursor-pointer p-2 flex items-center justify-center rounded-sm ${tab.id < 3 ? "max-md:col-span-1 max-md:row-span-1 max-md:row-start-1" : "max-md:col-span-2 max-md:row-span-1 max-md:row-start-2"}`}>
                                {tab.label}
                            </li>
                        )
                    })}
                </ul>
                <div className="grid grid-cols-1 grid-rows-10 md:grid-cols-3 md:grid-rows-5 gap-2 p-2 h-full">
                    <div className="bg-white col-span-1 row-span-4 row-start-1 md:col-span-2 md:row-span-3 md:row-start-1">1</div>
                    <div className="bg-white col-span-1 row-span-4 row-start-5 md:col-span-1 md:row-span-3 md:row-start-1">2</div>
                    <div className="bg-white col-span-1 row-span-2 row-start-9 md:col-span-3 md:row-start-4 p-2">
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