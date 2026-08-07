import {
    FaCode,
    FaFolder,
    FaCircleCheck,
    FaClock,
} from "react-icons/fa6";

const Stats = () => {

    const stats = [

        {
            icon: <FaCode />,
            color: "purple",
            value: "284",
            label: "Total Translations",
        },

        {
            icon: <FaFolder />,
            color: "blue",
            value: "41",
            label: "Projects",
        },

        {
            icon: <FaCircleCheck />,
            color: "green",
            value: "98.7%",
            label: "Accuracy",
        },

        {
            icon: <FaClock />,
            color: "orange",
            value: "126 hrs",
            label: "Time Saved",
        },

    ];

    return (

        <section className="stats">

            {

                stats.map((item) => (

                    <div
                        className="stat-card"
                        key={item.label}
                    >

                        <div
                            className={`stat-icon ${item.color}`}
                        >

                            {item.icon}

                        </div>

                        <div>

                            <h2>

                                {item.value}

                            </h2>

                            <p>

                                {item.label}

                            </p>

                        </div>

                    </div>

                ))

            }

        </section>

    );

};

export default Stats;