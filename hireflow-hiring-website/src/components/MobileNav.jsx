function MobileNav({ openMenu, handleMenuOpen }) {
    return (
        <nav className="lg:hidden">
            <button className="flex flex-col gap-1.5 cursor-pointer" onClick={() => handleMenuOpen()}>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "translate-y-2.5 -rotate-45" : ""}`}></div>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "opacity-0" : "opacity-100"}`}></div>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-300 ease-in-out ${openMenu === true ? "-translate-y-2.5 rotate-45" : ""}`}></div>
            </button>

            <div className={`bg-white flex flex-col gap-4 pt-8 text-blue-400 text-base font-semibold w-full h-screen absolute z-30 top-full transition-all duration-300 ease-in-out ${openMenu === true ? "translate-x-0 left-0" : "translate-x-full"}`}>
                <a className="relative after:content-[''] after:absolute after:-bottom-1 after:h-0.5 after:w-0 after:rounded-md after:bg-blue-400 after:left-1/2 after:-translate-x-1/2 hover:after:w-full after:transition-all after:duration-150 after:ease-in-out" href="#">Jobs</a>
                <a className="relative after:content-[''] after:absolute after:-bottom-1 after:h-0.5 after:w-0 after:rounded-md after:bg-blue-400 after:left-1/2 after:-translate-x-1/2 hover:after:w-full after:transition-all after:duration-150 after:ease-in-out" href="#">Companies</a>
                <a className="relative after:content-[''] after:absolute after:-bottom-1 after:h-0.5 after:w-0 after:rounded-md after:bg-blue-400 after:left-1/2 after:-translate-x-1/2 hover:after:w-full after:transition-all after:duration-150 after:ease-in-out" href="#">Resources</a>
                <a className="relative after:content-[''] after:absolute after:-bottom-1 after:h-0.5 after:w-0 after:rounded-md after:bg-blue-400 after:left-1/2 after:-translate-x-1/2 hover:after:w-full after:transition-all after:duration-150 after:ease-in-out" href="#">About</a>

                <div className="flex items-center gap-4">
                    <button className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer">
                        Sign In
                    </button>
                    <button className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer">
                        Get Started
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default MobileNav