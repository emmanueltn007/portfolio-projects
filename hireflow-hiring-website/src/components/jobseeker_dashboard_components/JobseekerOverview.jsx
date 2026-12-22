function JobseekerOverview({ jobseekerTabs, recruiters }) {
    return (
        <div className="flex flex-col col-span-4 col-start-2 bg-gray-100 min-h-screen">

            {/* TABS */}

            <div className="grid grid-cols-2 max-md:grid-rows-2 lg:grid-cols-3 gap-4 p-2">
                {jobseekerTabs.map((tab) => {
                    return (
                        <div key={tab.id} className={`text-gray-600 bg-white font-bold cursor-pointer flex gap-8 p-4 rounded-sm ${tab.id < 3 ? "max-lg:col-span-1 max-lg:row-span-1 max-lg:row-start-1" : "max-lg:col-span-2 max-lg:row-span-1 max-lg:row-start-2"}`}>
                            <div className="bg-gray-200 rounded-full self-start p-2">
                                <img className="h-8 text-white " src={tab.icon_path} alt="" />
                            </div>
                            
                            <div className="flex flex-col">
                                <span className="text-4xl">
                                    {tab.number}
                                </span>
                                <span>
                                    {tab.label}
                                </span>
                                <span className="text-green-500 font-semibold">
                                    +20%
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className="flex flex-col gap-4 md:grid-cols-3 md:grid-rows-5 md:gap-2 p-2">
                <div className="bg-white flex flex-col gap-2 col-span-1 row-span-4 row-start-1 md:col-span-2 md:row-span-3 md:row-start-1 rounded-sm p-4">
                    <h3 className="text-2xl text-gray-600 font-bold">
                        Application Activity
                    </h3>
                    <ul className="font-medium flex flex-col gap-2">
                        <li className="flex flex-col gap-2 bg-gray-100 p-4 rounded-sm">
                            Retail Buyer
                            <span>
                                Riverstone Shopfitters Group
                            </span>
                            <span>
                                Date applied: 07-Nov-2026
                            </span>
                            <span>
                                Status: Interview
                            </span>
                        </li>
                        <li className="flex flex-col gap-2 bg-gray-100 p-2 rounded-sm">
                            Legal Researcher
                            <span>
                                Atlas Legal Group
                            </span>
                            <span>
                                Date applied: 22-Nov-2026
                            </span>
                            <span>
                                Status: Reviewing
                            </span>
                        </li>
                    </ul>
                </div>
                <div className="bg-white flex flex-col gap-4 col-span-1 row-span-4 row-start-5 md:col-span-1 md:row-span-3 md:row-start-1 rounded-sm p-4">
                    <h3 className="text-2xl text-gray-600 font-bold">
                        Profile Strength
                    </h3>

                    <div className="flex flex-col gap-1">
                        <span className="text-xl font-semibold flex justify-center">
                            80%
                        </span>
                        <div className="flex items-center h-8 w-full bg-gray-300 rounded-l-full rounded-r-full pl-1">
                            <div className="bg-green-400 h-6 w-4/5 rounded-l-full rounded-r-full"></div>
                        </div>
                        <button className="bg-green-800 border-2 border-green-800 text-white hover:bg-white hover:text-green-800 duration-150 transition-all ease-in-out font-semibold py-1 rounded-sm cursor-pointer mt-4">
                            Complete Profile
                        </button>
                    </div>


                </div>
                <div className="bg-white col-span-1 row-span-2 row-start-9 md:col-span-3 md:row-start-4 p-4 rounded-sm">
                    <h3 className="text-2xl text-gray-600 font-bold">
                        Recommended Jobs
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {recruiters.slice(0, 3).map((job) => {
                            return (
                                <div className="flex flex-col gap-2 bg-gray-100 rounded-sm p-4">
                                    <span className="text-black font-semibold">
                                        {job.company_name}
                                    </span>
                                    <span className="text-gray-500 font-semibold">
                                        <span className="text-black">Salary:</span> R{job.salary.min}-R{job.salary.max}
                                    </span>
                                    <button className="bg-green-800 text-white font-semibold border-2 border-transparent hover:text-green-800 hover:bg-white hover:border-green-800 transition-all duration-150 ease-in-out px-4 py-1 rounded-sm cursor-pointer">
                                        View
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JobseekerOverview