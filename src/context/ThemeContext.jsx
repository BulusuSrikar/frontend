import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

    const [dark, setDark] = useState(() => {

        return localStorage.getItem("theme") !== "light";

    });

    useEffect(() => {

        if (dark) {

            document.body.classList.remove("light");

            localStorage.setItem("theme", "dark");

        } else {

            document.body.classList.add("light");

            localStorage.setItem("theme", "light");

        }

    }, [dark]);

    const toggleTheme = () => {

        setDark((prev) => !prev);

    };

    return (

        <ThemeContext.Provider
            value={{
                dark,
                toggleTheme,
            }}
        >

            {children}

        </ThemeContext.Provider>

    );

};

export const useTheme = () => useContext(ThemeContext);