import NavButtons from "./NavButtons";

function MobileNav({ openMenu, setOpenMenu, navTabs, handleMenuOpen, navigate }) {
    return (
        <nav className="lg:hidden">
            <button className="flex flex-col gap-1.5 cursor-pointer" onClick={() => handleMenuOpen()}>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "translate-y-2.5 -rotate-45" : ""}`}></div>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "opacity-0" : "opacity-100"}`}></div>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "-translate-y-2.5 rotate-45" : ""}`}></div>
            </button>

            <div className={`bg-white flex flex-col gap-4 pt-8 px-8 text-blue-400 text-base font-semibold w-full h-screen absolute z-30 top-full transition-all duration-300 ease-in-out ${openMenu === true ? "translate-x-0 left-0" : "translate-x-full"}`}>
                {navTabs.map((tab, index) => {
                    function handleNavigate() {
                        navigate(tab.path);
                    }

                    return (
                        <a onClick={() => handleNavigate()} key={index} className="border-b border-b-blue-400 pb-2" href="#">{tab.navName}</a>
                        
                    );
                })}

                <NavButtons />
            </div>
        </nav>
    );
}

export default MobileNav