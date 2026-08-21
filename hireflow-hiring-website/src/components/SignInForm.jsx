import { useState } from "react";
import { useNavigate } from "react-router";

function SignInForm({ isSignedIn, setIsSIgnedIn }) {
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ error, setError ] = useState("");
    const [success, setSuccess] = useState("");

    const navigate = useNavigate();

    function handleSignInSubmit (e) {
        e.preventDefault(e);

        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "" || password === "") {
            setError("Please sure your email and password fields are filled!");
        } else if (!validEmail.test(email)) {
            setError("Please enter a valid email!");
        } else {
            setEmail("");

            setPassword("");

            setIsSIgnedIn(!isSignedIn);

            setInterval(() => {
                setSuccess("Success, Redirecting ...");
                navigate("/sign_in/jobseeker_sign_in/dashboard")
            }, 5000);

            setError("");
        }
    }

    return (
        <div className="flex flex-col gap-4 justify-center items-center pt-36">

            <form noValidate onSubmit={handleSignInSubmit} action="" className="flex flex-col gap-4">

                {error && <p className="text-xs text-red-500 italic">{error}</p>}

                {success && <p className="text-xs text-green-500 italic">{success}</p>}

                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" className="border border-gray-400 pl-2 pr-4 py-2 rounded-md outline-none w-60" />

                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter your password" className="border border-gray-400 pl-2 pr-4 py-2 rounded-md outline-none w-60" />

                <button type="submit"  className="bg-blue-400 text-white font-semibold px-4 py-2 rounded-md cursor-pointer w-60 border-2 border-transparent hover:border-blue-400 hover:bg-white hover:text-blue-400 transition-all duration-150 ease-in-out">
                    Sign In
                </button>

            </form>

            <a href="#" className="text-sm text-blue-700 underline">
                Forgot Password
            </a>

            <a href="#" className="text-sm text-blue-700 underline">
                Register A New Account
            </a>

        </div>
    );
}

export default SignInForm