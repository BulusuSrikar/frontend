import {
    FaWandMagicSparkles,
    FaUpload,
    FaPlay,
} from "react-icons/fa6";

import UploadCard from "./UploadCard";

const Hero = () => {

    return (

        <section className="hero">

            <div className="hero-left">

                <span className="badge">

                    <span className="badge-icon">

                        <FaWandMagicSparkles />

                    </span>

                    AI Powered Translation

                </span>

                <h2>

                    Convert Legacy Assembly
                    <br />
                    into Enterprise COBOL

                </h2>

                <p>

                    Upload your Assembly source files and let our
                    AI engine analyze, translate and validate
                    production-ready COBOL code in seconds.

                </p>

                <div className="hero-buttons">

                    <button
                        className="primary-btn"
                        onClick={() =>
                            document.getElementById("uploadInput")?.click()
                        }
                    >

                        <FaUpload />

                        Upload File

                    </button>

                    <button className="secondary-btn">

                        <FaPlay />

                        Watch Demo

                    </button>

                </div>

            </div>

            <UploadCard />

        </section>

    );

};

export default Hero;