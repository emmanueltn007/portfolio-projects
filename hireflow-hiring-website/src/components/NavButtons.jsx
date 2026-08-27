import SignIn from "./SignIn";


function NavButtons() {

    return (
        <div className="flex flex-col lg:flex-row items-center gap-4 ">
            <div className="relative group/signin">
                <button className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer max-lg:w-full">
                    Sign In
                </button>
                <SignIn />
            </div>

            <button className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer max-lg:w-full">
                Get Started
            </button>
        </div>
    );
}

export default NavButtons