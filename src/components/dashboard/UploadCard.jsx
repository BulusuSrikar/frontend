import { useState } from "react";

import {
    FaCloudArrowUp,
    FaFileCode,
    FaWandMagicSparkles,
} from "react-icons/fa6";

const UploadCard = () => {

    const [file, setFile] = useState(null);

    const browse = () => {

        document.getElementById("uploadInput")?.click();

    };

    const handleFile = (selectedFile) => {

        if (!selectedFile) return;

        setFile(selectedFile);

    };

    return (

        <div className="hero-right">

            <div className="upload-card">

                <input
                    id="uploadInput"
                    type="file"
                    hidden
                    accept=".asm,.txt,.s"
                    onChange={(e) => handleFile(e.target.files[0])}
                />

                <div className="upload-icon">

                    {

                        file ?

                            <FaFileCode />

                        :

                            <FaCloudArrowUp />

                    }

                </div>

                <h3>

                    {

                        file ?

                            file.name

                        :

                            "Drag & Drop Files"

                    }

                </h3>

                <p>

                    {

                        file ?

                            `${(file.size / 1024).toFixed(1)} KB`

                        :

                            "Supports .ASM, .S, .TXT"

                    }

                </p>

                {

                    !file ?

                    (

                        <button
                            className="browse-btn"
                            onClick={browse}
                        >

                            Browse Files

                        </button>

                    )

                    :

                    (

                        <button
    className="primary-btn"
    onClick={() => {

        if (!file) return;

        console.log("Selected File:", file);

        // Later this will call your FastAPI backend
        // navigate("/translation");

    }}
>

    <FaWandMagicSparkles />

    Start Translation

</button>

                    )

                }

            </div>

        </div>

    );

};

export default UploadCard;