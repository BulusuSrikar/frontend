import { FaFileCode } from "react-icons/fa6";

const RecentTranslations = () => {

    const files = [

        {

            name: "payroll.asm",

            description: "Converted successfully • 2 mins ago",

            status: "Completed",

            className: "success",

        },

        {

            name: "banking_module.asm",

            description: "AI validation running",

            status: "Processing",

            className: "processing",

        },

        {

            name: "inventory.asm",

            description: "Ready for download",

            status: "Completed",

            className: "success",

        },

        {

            name: "finance.asm",

            description: "Waiting in queue",

            status: "Pending",

            className: "pending",

        },

    ];

    return (

        <div className="card recent-card">

            <div className="card-header">

                <h3>

                    Recent Translations

                </h3>

                <a href="#">

                    View All

                </a>

            </div>

            <div className="translation-list">

                {

                    files.map((file) => (

                        <div
                            className="translation-item"
                            key={file.name}
                        >

                            <div className="file-icon">

                                <FaFileCode />

                            </div>

                            <div className="file-info">

                                <h4>

                                    {file.name}

                                </h4>

                                <p>

                                    {file.description}

                                </p>

                            </div>

                            <span
                                className={`status ${file.className}`}
                            >

                                {file.status}

                            </span>

                        </div>

                    ))

                }

            </div>

        </div>

    );

};

export default RecentTranslations;