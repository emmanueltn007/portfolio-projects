function Header() {
    return (
        <header className="flex justify-between items-center">
            <img className="h-12" src="./images/logo.png" alt="hireflow's logo" />
            <nav className="flex gap-4">
                <button className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer">
                    Find A job
                </button>
                <button className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer">
                    Post A job
                </button>
            </nav>
        </header>
    );
}

export default Header