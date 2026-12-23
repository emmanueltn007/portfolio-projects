function SavedJobs({ recruiters }) {
    return (
        <div className="flex flex-col gap-4 bg-gray-100 min-h-screen p-4">
            <h3 className="text-2xl text-gray-600 font-bold rounded-sm">
                Saved Jobs
            </h3>

            <div className="flex flex-col gap-2 bg-white rounded-sm p-4">
                <div className="flex justify-between items-center">
                    <span>
                        2 Saved Jobs
                    </span>
                    <span className="cursor-pointer">
                       Sort by: Newest
                    </span>
                </div> 
                
                <hr /> 

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {recruiters.slice(0,2).map((job) => {
                            return (
                                <div key={job.job_id} className="flex flex-col gap-2 bg-gray-100 rounded-sm p-4">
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

            <span className="text-4xl font-bold text-gray-600">OR</span>

            <div className="flex flex-col gap-2 bg-white rounded-sm p-4">
                <h4>
                    No saved jobs yet
                </h4>
                <button className="bg-green-800 text-white font-semibold border-2 border-transparent hover:text-green-800 hover:bg-white hover:border-green-800 transition-all duration-150 ease-in-out px-4 py-1 rounded-sm cursor-pointer self-start">
                    Find Jobs
                </button>
            </div>
        </div>
    );
}

export default SavedJobs