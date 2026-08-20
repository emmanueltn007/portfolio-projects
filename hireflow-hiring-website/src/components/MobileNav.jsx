function MobileNav({ openMenu, handleMenuOpen }) {
    return (
        <nav className="lg:hidden">
            <button className="flex flex-col gap-1.5 cursor-pointer" onClick={() => handleMenuOpen()}>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-150 ease-in-out ${openMenu === true ? "translate-y-2.5 -rotate-45" : ""}`}></div>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-150 ease-in-out ${openMenu === true ? "opacity-0" : "opacity-100"}`}></div>
                <div className={`h-1 w-8 bg-blue-400 rounded-md transition-all duration-150 ease-in-out ${openMenu === true ? "-translate-y-2.5 rotate-45" : ""}`}></div>
            </button>
        </nav>
    );
}

export default MobileNav