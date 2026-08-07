import LoginForm from "./LoginForm";
import { FaShieldHalved, FaLock } from "react-icons/fa6";

function RightPanel() {
    return (
        <div className="right-panel">

            <div className="login-card">

                <div className="top">

                    <h2>Welcome Back</h2>

                    <p>Sign in to continue</p>

                </div>

                <LoginForm />

                <div className="security-info">

    <div className="security-item">

        <span className="security-icon">
            <FaShieldHalved />
        </span>

        <span>
            Enterprise Secure
        </span>

    </div>

    <div className="security-item">

        <span className="security-icon">
            <FaLock />
        </span>

        <span>
            256-bit Encryption
        </span>

    </div>

</div>

                <div className="copyright">

                    <p>© 2026 Assembly AI Platform</p>

                    <span>Version 1.0 Enterprise Edition</span>

                </div>

            </div>

        </div>
    );
}

export default RightPanel;