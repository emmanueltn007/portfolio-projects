import recruiterSidebarLinks from "../data/recruiterSidebarLinks.json"
import recruiterTabs from "../data/recruiterTabs.json"

function RecruiterDashboard() {
    return (
        <section className="lg:grid lg:grid-cols-5 h-screen gap-2 p-2">
            <div className="flex flex-col gap-2 col-span-1 bg-blue-200 p-2 max-lg:hidden">
                <h2 className="text-2xl text-white font-bold">Dashboard</h2>

                <ul className="flex flex-col gap-2">
                    {recruiterSidebarLinks.map((link) => {
                        return (
                            <li key={link.id} className="text-gray-600 font-bold bg-white p-2 rounded-sm cursor-pointer">
                                {link.label}
                            </li>
                        )
                    })}
                </ul>
            </div>
            <div className="flex flex-col gap-2 lg:col-span-4 bg-blue-400 p-2 h-full">
                <div className="flex justify-between items-center bg-white p-2">
                    <p>
                        Welcome back Emmanuel!
                    </p>
                    <button className="text-blue-400 font-bold bg-white border-2 border-blue-400 hover:bg-blue-400 hover:text-white transition-all duration-150 ease-in-out cursor-pointer rounded-sm px-2 py-1">
                        Post a Job
                    </button>
                </div>

                {/* TABS */}

                <ul className="grid grid-cols-2 grid-rows-2 lg:grid-cols-3 lg:grid-rows-1 gap-2">
                    {recruiterTabs.map((tab) => {
                        return (
                            <li key={tab.id} className={`text-gray-600 font-bold bg-white flex justify-center p-2 rounded-sm cursor-pointer ${tab.id < 3 ? "max-lg:col-span-1 max-lg:row-start-1" : "max-lg:col-span-2 max-lg:row-start-2"}`}>
                                {tab.label}
                            </li>
                        )
                    })}
                </ul>
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-5 gap-2 h-full">
                    <div className="col-span-1 bg-white lg:row-span-3 rounded-sm">1</div>
                    <div className="col-span-1 bg-white lg:row-span-3 rounded-sm">2</div>
                    <div className="col-span-1 lg:col-span-2 bg-white lg:row-span-2 rounded-sm">3</div>
                </div>
            </div>
        </section>
    );
}

export default RecruiterDashboard