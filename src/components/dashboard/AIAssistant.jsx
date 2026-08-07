import { FaRobot } from "react-icons/fa6";

const AIAssistant = () => {

    return (

        <div className="card ai-card">

            <div className="card-header">

                <h3>

                    AI Assistant

                </h3>

            </div>

            <div className="assistant">

                <div className="assistant-icon">

                    <FaRobot />

                </div>

                <h4>

                    Good Afternoon 👋

                </h4>

                <p>

                    I analyzed your recent projects and found
                    3 Assembly modules that can be translated
                    automatically with an estimated accuracy
                    above 98%.

                </p>

                <button className="primary-btn">

                    Start Translation

                </button>

            </div>

        </div>

    );

};

export default AIAssistant;