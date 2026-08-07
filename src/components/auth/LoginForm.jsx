import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaEnvelope,
    FaLock,
    FaPhone,
    FaArrowRightToBracket,
    FaGoogle,
    FaGithub,
} from "react-icons/fa6";

import { FiEye, FiEyeOff } from "react-icons/fi";

function LoginForm() {

    const navigate = useNavigate();

    const [phoneMode, setPhoneMode] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");

    const [phone, setPhone] = useState("");

    const [password, setPassword] = useState("");

    const [remember, setRemember] = useState(false);

    const [loading, setLoading] = useState(false);

    return (

        <>

            {/* EMAIL / PHONE TABS */}

            <div className="login-tabs">

                <div
                    className="slider"
                    style={{
                        transform: phoneMode
                            ? "translateX(100%)"
                            : "translateX(0%)",
                    }}
                />

                <button
                    type="button"
                    className={`tab ${!phoneMode ? "active" : ""}`}
                    onClick={() => setPhoneMode(false)}
                >
                    Email
                </button>

                <button
                    type="button"
                    className={`tab ${phoneMode ? "active" : ""}`}
                    onClick={() => setPhoneMode(true)}
                >
                    Phone
                </button>

            </div>

            <form>

                {
                    phoneMode ?

                    (

                        <div className="input-group">

                            <label>

                                Phone Number

                            </label>

                            <div className="input-box">

                                <span className="input-icon">
    <FaPhone />
</span>

                                <input
                                    type="tel"
                                    placeholder="+91 9876543210"
                                    value={phone}
                                    onChange={(e) =>
                                        setPhone(e.target.value)
                                    }
                                />

                            </div>

                        </div>

                    )

                    :

                    (

                        <div className="input-group">

                            <label>

                                Email Address

                            </label>

                            <div className="input-box">

                                <span className="input-icon">
                                    <FaEnvelope />
                                </span>

                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />

                            </div>

                        </div>

                    )

                }

                <div className="input-group">

                    <label>

                        Password

                    </label>

                    <div className="input-box">

                        <span className="input-icon">
    <FaLock />
</span>

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />

                        <button
    type="button"
    className="password-toggle"
    onClick={() => setShowPassword(!showPassword)}
>

    {showPassword ? <FiEyeOff /> : <FiEye />}

</button>

                    </div>

                </div>

                                <div className="options">

                    <label className="remember">

                        <input
                            type="checkbox"
                            checked={remember}
                            onChange={(e) =>
                                setRemember(e.target.checked)
                            }
                        />

                        <span>

                            Remember me

                        </span>

                    </label>

                    <a
                        href="#"
                        className="forgot-password"
                        onClick={(e) => {

                            e.preventDefault();

                            alert("Forgot Password page coming soon.");

                        }}
                    >

                        Forgot Password?

                    </a>

                </div>

                <button
                    type="submit"
                    className="login-button"
                    disabled={loading}
                    onClick={(e) => {

                        e.preventDefault();

                        if (loading) return;

                        setLoading(true);

                        setTimeout(() => {

                            setTimeout(() => {

                                navigate("/dashboard");

                            }, 1000);

                        }, 1500);

                    }}
                >

                    {

                        loading ?

                        <>

                            <i className="fa-solid fa-spinner fa-spin"></i>

                            Signing In...

                        </>

                        :

                        <>

                            <span className="btn-icon">

    <FaArrowRightToBracket />

</span>

                            Login

                        </>

                    }

                </button>

            </form>

            <div className="divider">

                <span>

                    OR CONTINUE WITH

                </span>

            </div>

            <div className="social-buttons">

                <button className="social google">

    <span className="social-icon">

        <FaGoogle />

    </span>

    <span>

        Google

    </span>

</button>

                <button className="social github">

    <span className="social-icon">

        <FaGithub />

    </span>

    <span>

        GitHub

    </span>

</button>

            </div>

            <div className="bottom-links">

                <p>

                    Don't have an account?

                </p>

                <a
                    href="#"
                    onClick={(e) => {

                        e.preventDefault();

                        navigate("/register");

                    }}
                >

                    Create Account

                </a>

            </div>

        </>

    );

}

export default LoginForm;