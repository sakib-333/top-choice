import { Link } from "react-router-dom";
import { ROUTES } from "@/config/routes";

const HomePage = () => {
    return (
        <div>
            <h1>Home</h1>

            <Link to={ROUTES.ABOUT}>About</Link>

            <br />

            <Link to={ROUTES.CONTACT}>Contact</Link>
        </div>
    );
};

export default HomePage;