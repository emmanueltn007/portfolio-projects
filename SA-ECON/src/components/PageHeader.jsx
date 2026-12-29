function PageHeader() {
    return (
        <header className="flex items-center justify-between">
            <h1 className="text-3xl text-[#252a57]">
                SA ECON
            </h1>
            <nav className="flex items-center gap-2">
                <input className="border border-[#777B91] outline-none p-1 rounded-sm" type="text" placeholder="Search indicators" />
                <button className="text-white bg-[#252a57] p-1 rounded-sm cursor-pointer">
                    Search
                </button>
            </nav>
            

            <span>
                Last updated: 29 Dec 2026
            </span>
        </header>
    );
}

export default PageHeader