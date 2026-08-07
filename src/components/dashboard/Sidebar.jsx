import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaArrowRightFromBracket } from "react-icons/fa6";

import {
    FaMicrochip,
    FaHouse,
    FaCode,
    FaFolderOpen,
    FaClockRotateLeft,
    FaChartColumn,
    FaGear,
} from "react-icons/fa6";

const Sidebar = () => {

    const user =
    JSON.parse(localStorage.getItem("currentUser")) || {
    firstName: "John",
    lastName: "Doe",
    };

    const navigate = useNavigate();

const [showMenu, setShowMenu] = useState(false);

const menuRef = useRef(null);

useEffect(() => {

    const closeMenu = (e) => {

        if (

            menuRef.current &&

            !menuRef.current.contains(e.target)

        ) {

            setShowMenu(false);

        }

    };

    document.addEventListener("mousedown", closeMenu);

    return () => {

        document.removeEventListener("mousedown", closeMenu);

    };

}, []);

    const logout = () => {

    localStorage.removeItem("currentUser");

    navigate("/login");

};

    const menuItems = [

        {
            name: "Dashboard",
            icon: FaHouse,
            path: "/dashboard",
        },

        {
            name: "Translator",
            icon: FaCode,
            path: "/translation",
        },

        {
            name: "Projects",
            icon: FaFolderOpen,
            path:"/projects",
        },

        {
            name: "History",
            icon: FaClockRotateLeft,
            path:"/history",
        },

        {
            name: "Analytics",
            icon: FaChartColumn,
            path:"/analytics",
        },

        {
            name: "Settings",
            icon: FaGear,
            path:"/settings",
        },

    ];

    <nav>

    {

        menuItems.map((item) => {

            const Icon = item.icon;

            return (

                <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                        isActive ? "active" : ""
                    }
                    end
                >

                    <span className="nav-icon">

                        <Icon />

                    </span>

                    {item.name}

                </NavLink>

            );

        })

    }

</nav>

    return (

        <aside className="sidebar">

            <div>

                <div className="logo">

                    <div className="logo-icon">

                        <FaMicrochip />

                    </div>

                    <div className="logo-content">

    <h2>

        Assembly AI

    </h2>

    <p>

        Enterprise

    </p>

</div>

                </div>

                <nav>

                    {

                        menuItems.map((item) => (

                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive ? "active" : ""
                                }
                                end
                            >

                                <span className="nav-icon">

                                    {item.icon}

                                </span>

                                {item.name}

                            </NavLink>

                        ))

                    }

                </nav>

            </div>

            <div className="sidebar-bottom">

                <div
                    className="user"
                    ref={menuRef}
                    onClick={() => setShowMenu(!showMenu)}
                >

                    <img
                        src={`https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=6d28d9&color=fff`}
                        alt="User"
                    />

                    <div>



                        <h4>

                            {user.firstName} {user.lastName}

                        </h4>

                        <p>

                            Administrator

                        </p>

                    </div>

                    {

    showMenu && (

        <div className="user-dropdown">

            <button
    onClick={(e) => {

        e.stopPropagation();

        logout();

    }}
>

                <FaArrowRightFromBracket />

                Logout

            </button>

        </div>

    )

}

                </div>

            </div>

        </aside>

    );

};

export default Sidebar;