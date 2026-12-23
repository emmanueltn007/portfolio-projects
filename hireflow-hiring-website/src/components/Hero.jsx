function Hero() {
    return (
        <section className="flex flex-col gap-8 mt-32">
            <div className="flex gap-4 justify-center items-center">
                <input className="border border-green-800 pl-2 pr-8 py-2 rounded-md outline-none cursor-pointer" type="text" placeholder="Search for a job" />
                <button className="text-white bg-green-800 font-bold px-4 py-2 rounded-md cursor-pointer">Search</button>
            </div>
            <div className="text-center">
                <h1 className="text-green-800 text-4xl font-bold">
                    Find Your Dream Job In Just A Few Clicks!
                </h1>
                <p>
                    This is one of the best sites to find a job with over 1000 job applications everyday
                </p>
            </div>

            <div className="flex gap-4 justify-center items-center">
                <button className="text-white bg-green-800 font-bold px-4 py-2 rounded-md cursor-pointer">
                    Find A job
                </button>
                <button className="text-white bg-green-800 font-bold px-4 py-2 rounded-md cursor-pointer">
                    Post A job
                </button>
            </div>

        </section>
    );
}

export default Hero