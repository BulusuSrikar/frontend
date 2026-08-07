import {
    FaFileImport,
    FaFolderPlus,
    FaBook,
} from "react-icons/fa6";

const QuickActions = () => {

    const actions = [

        {

            icon: <FaFileImport />,

            color: "purple",

            title: "Import Project",

            text:
                "Upload an existing Assembly project and continue where you left off.",

            button: "Import",

        },

        {

            icon: <FaFolderPlus />,

            color: "blue",

            title: "New Workspace",

            text:
                "Organize translations into dedicated workspaces for different clients.",

            button: "Create",

        },

        {

            icon: <FaBook />,

            color: "green",

            title: "Documentation",

            text:
                "Read migration guides, AI documentation and COBOL best practices.",

            button: "Open Docs",

        },

    ];

    return (

        <section className="quick-actions">

            {

                actions.map((item) => (

                    <div
                        className="card action-card"
                        key={item.title}
                    >

                        <div
                            className={`action-icon ${item.color}`}
                        >

                            {item.icon}

                        </div>

                        <h3>

                            {item.title}

                        </h3>

                        <p>

                            {item.text}

                        </p>

                        <button className="secondary-btn">

                            {item.button}

                        </button>

                    </div>

                ))

            }

        </section>

    );

};

export default QuickActions;