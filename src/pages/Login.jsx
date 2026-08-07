import "../styles/login.css";

import LeftPanel from "../components/auth/LeftPanel";
import RightPanel from "../components/auth/RightPanel";

function Login() {

    return (

        <div className="login-page">

            <div className="background">

                <span className="blob blob1"></span>
                <span className="blob blob2"></span>
                <span className="blob blob3"></span>

            </div>

            <div className="login-container">

                <LeftPanel />

                <RightPanel />

            </div>

            <div className="floating-elements">

                <div className="circle c1"></div>
                <div className="circle c2"></div>
                <div className="circle c3"></div>
                <div className="circle c4"></div>

                <div className="grid-pattern"></div>

            </div>

        </div>

    );

}

export default Login;