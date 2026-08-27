function JobseekerDashboard() {
    return (
        <section className="grid grid-cols-4 h-screen">
            <div className="col-span-1 bg-blue-200">
                <h2 className="text-xl text-gray-600">Dashboard</h2>

                <ul className="flex flex-col gap-2">
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        Find Jobs
                    </li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        Saved Jobs
                    </li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        Applications
                    </li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        Recommended
                    </li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        Messages
                    </li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        Resume
                    </li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        Job Alerts
                    </li>
                    <li className="border-2 border-gray-400"></li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                        My Profile
                    </li>
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">
                       Settings
                    </li>
                </ul>
            </div>
            <div className="col-span-3 bg-blue-400"></div>
        </section>
    );
}

export default JobseekerDashboard