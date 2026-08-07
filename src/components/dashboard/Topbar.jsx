import { useEffect, useState } from "react";

import {
    FaBell,
    FaUser,
    FaMoon,
    FaSun,
} from "react-icons/fa6";

import { useTheme } from "../../context/ThemeContext";


const Topbar = () => {

    const { dark, toggleTheme } = useTheme();

    const [open, setOpen] = useState(false);

    const [greeting, setGreeting] = useState("Dashboard");

    const [time, setTime] = useState("");

    useEffect(() => {

        const hour = new Date().getHours();

        if (hour < 12) {

            setGreeting("Good Morning ☀️");

        }

        else if (hour < 18) {

            setGreeting("Good Afternoon 🌤️");

        }

        else {

            setGreeting("Good Evening 🌙");

        }

        const updateClock = () => {

            setTime(

                new Date().toLocaleTimeString([], {

                    hour: "2-digit",

                    minute: "2-digit",

                    second: "2-digit",

                })

            );

        };

        updateClock();

        const timer = setInterval(updateClock, 1000);

        return () => clearInterval(timer);

        

    }, []);

    return (

        <header className="topbar">

            <div>

                <h1>

                    {greeting}

                </h1>

                <p>

                    Welcome back. Ready to modernize some legacy code?

                </p>

            </div>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "18px",
                }}
            >

                <div className="live-clock">

                    {time}

                </div>

                <div className="top-actions">

                    <button
    title="Theme"
    onClick={toggleTheme}
>

    {

        dark ?

            <FaMoon />

        :

            <FaSun />

    }

</button>

                    

                    <div className="notification-wrapper">

    <button onClick={() => setOpen(!open)}>

        <FaBell />

    </button>

    <span className="notification-badge">

        3

    </span>

    {open && (
    <div
        style={{
            position: "absolute",
            top: "80px",
            right: "0",
            width: "300px",
            background: "red",
            color: "white",
            padding: "20px",
            zIndex: 999999,
        }}
    >
        Notification Test
    </div>
)}

    

</div>

                    <button title="Profile">

                        <FaUser />

                    </button>

                </div>

            </div>

        </header>

    );

};

export default Topbar;