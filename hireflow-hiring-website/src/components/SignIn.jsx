function SignIn({ navigate }) {
    const personel = [
        {
            id: "recruiter",
            title: "Sign In As A Jobseeker",
            path: "/sign_in/jobseeker_sign_in"
        }, {
            id: "jobseeker",
            title: "Sign In As A Recruiter",
            path: "/sign_in/recruiter_sign_in"
        }
    ];

    return (
        <section className="hidden group-hover/signin:flex flex-col gap-4 pt-36 absolute">

            {personel.map((p) => {
                return (
                    <button 
                        key={p.id} 
                        onClick={() => navigate(p.path)} 
                        className="border-2 border-blue-400 text-blue-400 font-semibold py-2 px-4 rounded-md cursor-pointer hover:bg-blue-400 hover:text-white transition-all duration-150 ease-in-out self-center">
                        {p.title}
                    </button>
                );
            })}
        </section>
    );
}

export default SignIn