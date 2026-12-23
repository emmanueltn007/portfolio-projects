function Applications({ applicationsOverviewTabs, recruiters }) {
    return (
        <div className="flex flex-col gap-4 bg-gray-100 min-h-screen p-4">
            <div>
                <h3 className="text-2xl text-gray-600 font-bold">
                    My Applications
                </h3>
                <p>
                    Track the status of all your job applications.
                </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {applicationsOverviewTabs.map((tab) => {
                    return (
                        <div key={tab.id} className="flex gap-4 p-4 rounded-sm bg-white">
                            <div className="bg-gray-200 rounded-full self-start p-2">
                                <img className="h-8 text-white " src={tab.icon_path} alt="" />
                            </div>

                            <div className="flex flex-col font-semibold">
                                <span className="text-4xl">
                                    {tab.number}
                                </span>
                                <span className="text-gray-400">
                                    {tab.label}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="flex flex-col gap-4">
                <div className="md:grid md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <div className="bg-green-800 text-white text-center font-semibold rounded-sm p-2">All</div>
                    <div className="bg-green-800 text-white text-center font-semibold rounded-sm p-2">Submitted</div>
                    <div className="bg-green-800 text-white text-center font-semibold rounded-sm p-2">Reviewing</div>
                    <div className="bg-green-800 text-white text-center font-semibold rounded-sm p-2">Interviews</div>
                    <div className="bg-green-800 text-white text-center font-semibold rounded-sm p-2">Offers</div>
                    <div className="bg-green-800 text-white text-center font-semibold rounded-sm p-2">Rejected</div>
                </div>
                <div className="grid grid-rows-4  gap-2">
                    {recruiters.slice(0, 4).map((job) => {
                        return (
                            <div key={job.job_id} className="flex flex-col gap-2 p-4 bg-white">
                                <div className="flex justify-between">
                                    <span className="text-gray-400 text-xl font-semibold">
                                        {job.job_title}
                                    </span>
                                    <span className="text-green-600 bg-green-300 py-1 px-2 rounded-3xl">
                                        Interview
                                    </span>
                                </div>
                                <div className="flex gap-2 justify-between items-center">
                                    <span className="flex flex-col gap-2">
                                        <span>
                                            {job.company_name} - {job.location.city}
                                        </span>
                                        <span className="text-sm font-light">
                                            Applied 17 Dec 2026
                                        </span>
                                    </span>
                                    <a href="#" className="text-blue-700">View Details</a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <div className="flex justify-between items-center bg-white p-4">
                <p>
                    Showing 4 of 12 applications
                </p>
                <a href="#" className="text-blue-700">View All</a>
            </div>
        </div>
    );
}

export default Applications