import NavButtons from "./NavButtons";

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
            <NavButtons />
        </nav>
    );
}

export default DesktopNav