import SidebarLinks from "./jobseeker_dashboard_components/SidebarLinks";

function MobileNav({ jobseekerSidebarLinks, openMenu, setOpenMenu, navTabs, handleMenuOpen, navigate }) {

    return (
        <nav className="lg:hidden">
            <button className="flex flex-col gap-1.5 cursor-pointer" onClick={() => handleMenuOpen()}>
                <div className={`h-1 w-8 bg-green-800 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "translate-y-2.5 -rotate-45" : ""}`}></div>
                <div className={`h-1 w-8 bg-green-800 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "opacity-0" : "opacity-100"}`}></div>
                <div className={`h-1 w-8 bg-green-800 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "-translate-y-2.5 rotate-45" : ""}`}></div>
            </button>

            <div className={`bg-white flex flex-col gap-4 pt-8 pb-8 px-8 text-green-800 text-base font-semibold w-full fixed left-0 top-12 h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain z-30 transition-all duration-300 ease-in-out ${openMenu ? "translate-x-0" : "translate-x-full"}`}>

                <SidebarLinks jobseekerSidebarLinks={jobseekerSidebarLinks} navigate={navigate} setOpenMenu={setOpenMenu} />
                
                {navTabs.map((tab, index) => {
                    function handleClick(e) {
                        e.preventDefault();
                        navigate(tab.path);
                        setOpenMenu(false);
                    }

                    return (
                        <a onClick={handleClick} key={index} className="border-b border-b-green-800 pb-2" href="#">{tab.navName}</a>

                    );
                })}

                <div className="flex flex-col lg:flex-row items-center gap-4 ">
                    <button onClick={() => {navigate("/jobseeker_dashboard"); setOpenMenu(false)}} className="text-white bg-green-800 font-bold px-4 py-2 rounded-md cursor-pointer max-lg:w-full">
                        Jobseeker
                    </button>

                    <button onClick={() => {navigate("/recruiter_dashboard"); setOpenMenu(false)} } className="text-white bg-green-800 font-bold px-4 py-2 rounded-md cursor-pointer max-lg:w-full">
                        Recruiter
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default MobileNav