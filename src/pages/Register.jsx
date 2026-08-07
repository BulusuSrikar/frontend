import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/register.css";

import {
    FaMicrochip,
    FaBolt,
    FaBrain,
    FaLock,
    FaUser,
    FaEnvelope,
    FaGoogle,
    FaGithub,
    FaShieldHalved,
    FaCloud,
    FaUserPlus,
} from "react-icons/fa6";

import { FiEye, FiEyeOff } from "react-icons/fi";

const Register = () => {

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");

    const [lastName, setLastName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [agree, setAgree] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    return (

        <>

            <div className="background">

                <span className="blob blob1"></span>

                <span className="blob blob2"></span>

                <span className="blob blob3"></span>

            </div>

            <div className="register-container">

                {/* LEFT PANEL */}

                <div className="left-panel">

                    <div>

                        <div className="brand">

                            <div className="logo">

                                <div className="logo-inner">

                                    <FaMicrochip />

                                </div>

                            </div>

                            <h1>

                                Assembly AI

                            </h1>

                            <p>

                                AI Powered Legacy Code Translation

                            </p>

                        </div>

                        <div className="hero">

                            <h2>

                                Start Modernizing Legacy Systems Today

                            </h2>

                            <p>

                                Create your workspace and unlock
                                AI powered Assembly to COBOL translation,
                                dependency analysis,
                                validation,
                                documentation,
                                and intelligent modernization.

                            </p>

                        </div>

                    </div>

                    <div className="benefits">

                        <div className="benefit">

                            <div className="icon">

                                <FaBolt />

                            </div>

                            <div>

                                <h4>

                                    Lightning Fast

                                </h4>

                                <p>

                                    Translate thousands of lines instantly.

                                </p>

                            </div>

                        </div>

                        <div className="benefit">

                            <div className="icon">

                                <FaBrain />

                            </div>

                            <div>

                                <h4>

                                    AI Powered

                                </h4>

                                <p>

                                    Enterprise-grade translation engine.

                                </p>

                            </div>

                        </div>

                        <div className="benefit">

                            <div className="icon">

                                <FaLock />

                            </div>

                            <div>

                                <h4>

                                    Secure Platform

                                </h4>

                                <p>

                                    Your projects stay private and protected.

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* RIGHT PANEL */}

                <div className="right-panel">

                    <div className="register-card">

                        <div className="header">

                            <h2>

                                Create Account

                            </h2>

                            <p>

                                Join thousands of developers using AI.

                            </p>

                        </div>

                        <form>

                            <div className="row">

                                <div className="input-group">

                                    <label>

                                        First Name

                                    </label>

                                    <div className="input-box">

                                        <span className="input-icon">

                                            <FaUser />

                                        </span>

                                        <input
                                            type="text"
                                            placeholder="John"
                                            value={firstName}
                                            onChange={(e) =>
                                                setFirstName(e.target.value)
                                            }
                                        />

                                    </div>

                                </div>

                                <div className="input-group">

                                    <label>

                                        Last Name

                                    </label>

                                    <div className="input-box">

                                        <span className="input-icon">

                                            <FaUser />

                                        </span>

                                        <input
                                            type="text"
                                            placeholder="Doe"
                                            value={lastName}
                                            onChange={(e) =>
                                                setLastName(e.target.value)
                                            }
                                        />

                                    </div>

                                </div>

                            </div>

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

                                                        <div className="row">

                                <div className="input-group">

                                    <label>

                                        Password

                                    </label>

                                    <div className="input-box">

                                        <span className="input-icon">

                                            <FaLock />

                                        </span>

                                        <input
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            placeholder="Create password"
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }
                                        />

                                        <button
                                            type="button"
                                            className="password-toggle"
                                            onClick={() =>
                                                setShowPassword(
                                                    !showPassword
                                                )
                                            }
                                        >

                                            {
                                                showPassword ?

                                                    <FiEyeOff />

                                                    :

                                                    <FiEye />
                                            }

                                        </button>

                                    </div>

                                </div>

                                <div className="input-group">

                                    <label>

                                        Confirm Password

                                    </label>

                                    <div className="input-box">

                                        <span className="input-icon">

                                            <FaLock />

                                        </span>

                                        <input
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            placeholder="Confirm password"
                                            value={confirmPassword}
                                            onChange={(e) =>
                                                setConfirmPassword(
                                                    e.target.value
                                                )
                                            }
                                        />

                                        <button
                                            type="button"
                                            className="password-toggle"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                        >

                                            {
                                                showConfirmPassword ?

                                                    <FiEyeOff />

                                                    :

                                                    <FiEye />
                                            }

                                        </button>

                                    </div>

                                </div>

                            </div>

                            <div className="password-strength">

                                <div className="strength-bar">

                                    <span
                                        id="strengthFill"
                                        style={{

                                            width:

                                                password.length === 0
                                                    ? "0%"
                                                : password.length < 8
                                                    ? "25%"
                                                : /[A-Z]/.test(password) &&
                                                  /[0-9]/.test(password) &&
                                                  /[^A-Za-z0-9]/.test(password)
                                                    ? "100%"
                                                : /[A-Z]/.test(password) &&
                                                  /[0-9]/.test(password)
                                                    ? "75%"
                                                : "50%",

                                            background:

                                                password.length === 0
                                                    ? "#ef4444"
                                                : password.length < 8
                                                    ? "#ef4444"
                                                : /[A-Z]/.test(password) &&
                                                  /[0-9]/.test(password) &&
                                                  /[^A-Za-z0-9]/.test(password)
                                                    ? "#22c55e"
                                                : /[A-Z]/.test(password) &&
                                                  /[0-9]/.test(password)
                                                    ? "#3b82f6"
                                                : "#f59e0b",

                                        }}
                                    ></span>

                                </div>

                                <p
                                    id="strengthText"
                                    style={{

                                        color:

                                            password.length === 0
                                                ? "#94a3b8"
                                            : password.length < 8
                                                ? "#ef4444"
                                            : /[A-Z]/.test(password) &&
                                              /[0-9]/.test(password) &&
                                              /[^A-Za-z0-9]/.test(password)
                                                ? "#22c55e"
                                            : /[A-Z]/.test(password) &&
                                              /[0-9]/.test(password)
                                                ? "#3b82f6"
                                            : "#f59e0b",

                                    }}
                                >

                                    {

                                        password.length === 0
                                            ? "Password Strength"
                                        : password.length < 8
                                            ? "Weak Password"
                                        : /[A-Z]/.test(password) &&
                                          /[0-9]/.test(password) &&
                                          /[^A-Za-z0-9]/.test(password)
                                            ? "Strong Password"
                                        : /[A-Z]/.test(password) &&
                                          /[0-9]/.test(password)
                                            ? "Good Password"
                                        : "Medium Password"

                                    }

                                </p>

                            </div>

                                                        <div className="terms">

                                <label>

                                    <input
                                        type="checkbox"
                                        checked={agree}
                                        onChange={(e) =>
                                            setAgree(e.target.checked)
                                        }
                                    />

                                    <span>

                                        I agree to the{" "}

                                        <a
                                            href="#"
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            Terms of Service
                                        </a>

                                        {" "}and{" "}

                                        <a
                                            href="#"
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            Privacy Policy
                                        </a>

                                    </span>

                                </label>

                            </div>

                            <button
                                className="register-button"
                                type="submit"
                                disabled={loading}
                                onClick={(e) => {

                                    e.preventDefault();

                                    if (loading) return;

                                    if (
                                        firstName.trim() === "" ||
                                        lastName.trim() === "" ||
                                        email.trim() === "" ||
                                        password.length < 8 ||
                                        password !== confirmPassword ||
                                        !agree
                                    ) {

                                        alert(
                                            "Please fill all fields correctly."
                                        );

                                        return;

                                    }

                                    setLoading(true);

                                    setTimeout(() => {

                                        setTimeout(() => {

                                            navigate("/login");

                                        }, 1200);

                                    }, 1800);

                                }}
                            >

                                {

                                    loading ?

                                    <>

                                        <i className="fa-solid fa-spinner fa-spin"></i>

                                        Creating Account...

                                    </>

                                    :

                                    <>

                                        <FaUserPlus />

                                        Create Account

                                    </>

                                }

                            </button>

                        </form>

                        <div className="divider">

                            <span>

                                OR SIGN UP WITH

                            </span>

                        </div>

                        <div className="social-buttons">

                            <button
                                className="social google"
                                onClick={() =>
                                    alert("Google Sign In Coming Soon")
                                }
                            >

                                <FaGoogle />

                                Google

                            </button>

                            <button
                                className="social github"
                                onClick={() =>
                                    alert("GitHub Sign In Coming Soon")
                                }
                            >

                                <FaGithub />

                                GitHub

                            </button>

                        </div>

                        <div className="login-link">

                            <p>

                                Already have an account?

                            </p>

                            <a
                                href="#"
                                onClick={(e) => {

                                    e.preventDefault();

                                    navigate("/login");

                                }}
                            >

                                Login Instead

                            </a>

                        </div>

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

                            <div className="security-item">

                                <span className="security-icon">

                                    <FaCloud />

                                </span>

                                <span>

                                    Cloud Ready

                                </span>

                            </div>

                        </div>

                        <div className="copyright">

                            <p>

                                © 2026 Assembly AI Platform

                            </p>

                            <span>

                                AI Powered Legacy Modernization

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            <div className="floating-elements">

                <div className="circle c1"></div>

                <div className="circle c2"></div>

                <div className="circle c3"></div>

                <div className="circle c4"></div>

                <div className="grid-pattern"></div>

            </div>

        </>

    );

};

export default Register;