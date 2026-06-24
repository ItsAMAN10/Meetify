import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const withAuth = (WrappedComponent) => {
    const AuthComponent = (props) => {
        const router = useNavigate();

        const isAuthenticated = () => {
            // A cleaner way to return true if the token exists, and false if it doesn't
            return !!localStorage.getItem("token");
        }

        useEffect(() => {
            if (!isAuthenticated()) {
                router("/auth");
            }
        }, [router]); // <-- Added router here to fix the ESLint warning

        return <WrappedComponent {...props} />
    }

    return AuthComponent;
}

export default withAuth;