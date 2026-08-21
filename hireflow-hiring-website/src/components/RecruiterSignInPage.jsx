function RecruiterSignInPage () {
    return (
        <div className="flex flex-col gap-4 justify-center items-center pt-36">
            <input type="email" placeholder="Enter your email" className="border border-gray-400 pl-2 pr-4 py-2 rounded-md outline-none w-60" />
            <input type="password" placeholder="Enter your password" className="border border-gray-400 pl-2 pr-4 py-2 rounded-md outline-none w-60" />
            <button className="bg-blue-400 text-white font-semibold px-4 py-2 rounded-md cursor-pointer w-60 border-2 border-transparent hover:border-blue-400 hover:bg-white hover:text-blue-400 transition-all duration-150 ease-in-out">
                Sign In
            </button>
            <a href="#" className="text-sm text-blue-700 underline">
                Forgot Password
            </a>
            <a href="#" className="text-sm text-blue-700 underline">
                Register A New Account
            </a>
        </div>
    );
}

export default RecruiterSignInPage