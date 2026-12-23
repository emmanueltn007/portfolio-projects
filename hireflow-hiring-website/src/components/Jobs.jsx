import { Link } from "react-router"
import recruiters from "../data/recruiters.json"

function Jobs({ navigate }) {

    return (
        <div className="bg-gray-300 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-2 gap-2 h-full">
            {recruiters.map((recruiter) => {
                return (
                    <div key={recruiter.job_id} className="bg-white flex flex-col gap-4 p-4 rounded-sm">
                        <div className="flex gap-1 items-center">
                            <span className="bg-gray-600 h-8 w-8 rounded-full"></span>
                            <span>
                                {recruiter.company_name}
                            </span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <span className="text-md font-semibold">
                                {recruiter.job_title}
                            </span>
                            <span>
                                {recruiter.location.display}
                            </span>
                            <span className="flex flex-col">
                                <span>
                                    <span className="font-semibold">Date posted:</span> {recruiter.date_posted}
                                </span>
                                <span>
                                    <span className="font-semibold">Application deadline:</span> {recruiter.application_deadline}
                                </span>
                            </span>
                            <span>
                                <span className="font-semibold">Salary:</span> R{recruiter.salary.min}-R{recruiter.salary.max}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <button className="text-white bg-green-800 border-2 border-green-800 hover:text-green-800 hover:bg-white transition-all duration-150 ease-in-out font-semibold  px-4 py-1 rounded-sm cursor-pointer">
                                Apply
                            </button>
                            <button onClick={() => navigate("/job_details")} className="text-white bg-green-800 border-2 border-green-800 hover:text-green-800 hover:bg-white transition-all duration-150 ease-in-out font-semibold  px-4 py-1 rounded-sm cursor-pointer">
                                View
                            </button>

                            <Link to={`/jobs/${recruiter.job_id}`}>
                            View
                            </Link>
                        </div>
                    </div>
                )
            })}
        </div>
    );
}

export default Jobs