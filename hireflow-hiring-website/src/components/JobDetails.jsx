import { useParams } from "react-router";

function JobDetails({ recruiters }) {
    const { id } = useParams();

    const job = recruiters.find((r) => String(r.job_id) === id);

    if (!job) return <p>Job Not Found</p>

    return (
        <section className="flex flex-col gap-4 bg-gray-100 p-4">
            <div className="flex flex-col gap-4 bg-white p-4 rounded-sm">
                <button className="self-start text-gray-600 font-semibold cursor-pointer">Back to jobs</button>
                <div className="flex justify-between">
                    <div className="flex gap-4">
                        <div className="bg-gray-100 h-16 w-16 rounded-sm">

                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-600 text-3xl font-bold">
                                {job.job_title}
                            </span>
                            <span className="text-gray-500 text-xl font-semibold">
                                {job.company_name}
                            </span>
                            <span>
                                {job.location.display} - {job.employment_type} - R{job.salary.min}-R{job.salary.max}
                            </span>
                        </div>
                    </div>
                    <div className="flex gap-4 self-start">
                        <button className="text-white bg-green-800 border-2 border-green-800 hover:text-green-800 hover:bg-white transition-all duration-150 ease-in-out font-semibold  px-4 py-1 rounded-sm cursor-pointer">
                            Save
                        </button>
                        <button className="text-white bg-green-800 border-2 border-green-800 hover:text-green-800 hover:bg-white transition-all duration-150 ease-in-out font-semibold  px-4 py-1 rounded-sm cursor-pointer">
                            Apply
                        </button>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col gap-4 col-span-2">

                    <div className="flex flex-col gap-4 bg-white p-4 rounded-sm">
                        <h3 className="text-2xl text-gray-600 font-bold">
                            About the Role
                        </h3>
                        <p>
                            {job.job_description}
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 bg-white p-4 rounded-sm">
                        <h3 className="text-2xl text-gray-600 font-bold">
                            Responsibilities
                        </h3>
                        <ul>
                            {job.responsibilities.map((responsibility, index) => {
                                return (
                                    <li key={index} className="list-disc">
                                        {responsibility}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4 bg-white p-4 rounded-sm">
                        <h3 className="text-2xl text-gray-600 font-bold">
                            Requirements
                        </h3>
                        <ul>
                            {job.skills_required.map((requirement, index) => {
                                return (
                                    <li key={index} className="list-disc">
                                        {requirement}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
                <div className="grid grid-rows-2 gap-4 col-span-1">
                    <div className="flex flex-col gap-4 bg-white p-4">
                        <h3 className="text-2xl text-gray-600 font-bold">
                            Company Info
                        </h3>
                        <div className="flex gap-4">
                            <div className="bg-gray-100 h-12 w-12 rounded-sm">

                            </div>
                            <div className="flex flex-col gap-2">
                                <span>
                                    {job.company_name}
                                </span>
                                <span>
                                    {job.company_size}
                                </span>
                            </div>
                        </div>
                        <button className="text-green-800 bg-gray-100 border-2 border-green-800 font-semibold  px-4 py-1 rounded-sm cursor-pointer">
                            View Company
                        </button>
                    </div>
                    <div className="bg-white p-4">
                        <h3 className="text-2xl text-gray-600 font-bold">
                            Benefits
                        </h3>
                        <ul>
                            {job.benefits.map((benefit, index) => {
                                return (
                                    <li key={index} className="list-disc">
                                        {benefit}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>

        </section>
    );
}

export default JobDetails