import { useNavigate } from "react-router";

function NavButtons() {

    const navigate = useNavigate();
    
    return (
        <div className="flex items-center gap-4">
            <button onClick={() => navigate("/sign_in")} className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer">
                Sign In
            </button>
            <button className="text-white bg-blue-400 font-bold px-4 py-2 rounded-md cursor-pointer">
                Get Started
            </button>
        </div>
    );
}

export default NavButtons