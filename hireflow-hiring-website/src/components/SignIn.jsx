function SignIn ({ navigate }) {
    return (
        <section className="flex gap-4 items-center justify-center pt-36">
            <button onClick={() => navigate("/sign_in/jobseeker_sign_in")} className="border-2 border-blue-400 text-blue-400 font-semibold py-2 px-4 rounded-md cursor-pointer hover:bg-blue-400 hover:text-white transition-all duration-150 ease-in-out">
                Sign In As A Jobseeker
            </button>
            <button onClick={() => navigate("/sign_in/recruiter_sign_in")} className="border-2 border-blue-400 text-blue-400 font-semibold py-2 px-4 rounded-md cursor-pointer hover:bg-blue-400 hover:text-white transition-all duration-150 ease-in-out">
                Sign In As A Recruiter
            </button>
        </section>
    );
}

export default SignIn