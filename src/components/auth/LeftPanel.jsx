import {
    FaMicrochip,
    FaShieldHalved,
    FaWandMagicSparkles,
    FaChartLine,
} from "react-icons/fa6";

function LeftPanel() {

    return (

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

                        Legacy Code Translation Platform

                    </p>

                </div>

                <div className="hero">

                    <h2>

                        Modernize Mainframe Applications
                        using Artificial Intelligence

                    </h2>

                    <p>

                        Convert Assembly language into COBOL,
                        analyze dependencies,
                        validate outputs and generate
                        enterprise ready code with one click.

                    </p>

                </div>

            </div>

            <div className="feature-list">

                <div className="feature">

                    <div className="icon">

                        <FaShieldHalved />

                    </div>

                    <div>

                        <h4>

                            Enterprise Security

                        </h4>

                        <p>

                            Secure document processing

                        </p>

                    </div>

                </div>

                <div className="feature">

                    <div className="icon">

                        <FaWandMagicSparkles />

                    </div>

                    <div>

                        <h4>

                            AI Translation

                        </h4>

                        <p>

                            Assembly → COBOL

                        </p>

                    </div>

                </div>

                <div className="feature">

                    <div className="icon">

                        <FaChartLine />

                    </div>

                    <div>

                        <h4>

                            98.7% Accuracy

                        </h4>

                        <p>

                            Production Ready Results

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default LeftPanel;