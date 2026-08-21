import SignInForm from "./SignInForm";

function JobseekerSignInPage ({ isSignedIn, setIsSignedIn }) {
    return (
        <SignInForm isSignedIn={isSignedIn} setIsSIgnedIn={setIsSignedIn} />
    );
}

export default JobseekerSignInPage