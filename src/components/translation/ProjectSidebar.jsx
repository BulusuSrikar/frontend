import { FaFileCode } from "react-icons/fa6";

function ProjectSidebar() {

    const files = [
        "payroll.asm",
        "inventory.asm",
        "customer.asm",
        "finance.asm",
        "report.asm",
    ];

    return (

        <aside className="translation-sidebar">

            <div className="sidebar-card">

                <h3>

                    PROJECT FILES

                </h3>

                <div className="project-list">

                    {files.map((file, index) => (

                        <div
                            key={file}
                            className={`project ${index === 0 ? "active" : ""}`}
                        >

                            <FaFileCode />

                            <span>{file}</span>

                        </div>

                    ))}

                </div>

            </div>

        </aside>

    );

}

export default ProjectSidebar;