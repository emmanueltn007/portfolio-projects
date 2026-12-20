function DesktopNav({ navTabs, navigate }) {
    return (
        <nav className="flex gap-8 max-lg:hidden">
            <div className="flex items-center gap-4 text-blue-400 text-base font-semibold">
                {navTabs.map((tab, index) => {
                    return (
                        <a onClick={() => navigate(tab.path)} key={index} className="relative after:content-[''] after:absolute after:-bottom-1 after:h-0.5 after:w-0 after:rounded-md after:bg-blue-400 after:left-1/2 after:-translate-x-1/2 hover:after:w-full after:transition-all after:duration-150 after:ease-in-out" href="#">{tab.navName}</a>
                    );
                })}
            </div>

            {/* BUTTONS */}

            <div className="flex flex-col lg:flex-row items-center gap-4 ">
                <button onClick={() => navigate("/jobseeker_dashboard")} className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer max-lg:w-full">
                    Jobseeker
                </button>

                <button  onClick={() => navigate("/recruiter_dashboard")} className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer max-lg:w-full">
                    Recruiter
                </button>
            </div>
        </nav>
    );
}

export default DesktopNav