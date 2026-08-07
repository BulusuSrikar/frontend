import { useState } from "react";

import TranslationTopbar from "../components/translation/TranslationTopbar";
import Stepper from "../components/translation/Stepper";
import ProjectSidebar from "../components/translation/ProjectSidebar";
import Workspace from "../components/translation/Workspace";

import "../styles/translation.css";

function Translation() {

    const [assemblyCode, setAssemblyCode] = useState("");

    const [cobolCode, setCobolCode] = useState("");

    const [metrics, setMetrics] = useState({
    assemblyLines: 0,
    cobolLines: 0,
    dependencies: 0,
    accuracy: "--",
    time: "--",
});

const [logs, setLogs] = useState([
    "Waiting for Assembly file..."
]);

const [validation, setValidation] = useState({
    syntax: false,
    variables: false,
    dependencies: false,
    business: false,
});

    return (

        <div className="translation-layout">

            <TranslationTopbar

    assemblyCode={assemblyCode}
    setAssemblyCode={setAssemblyCode}

    cobolCode={cobolCode}
    setCobolCode={setCobolCode}

    setMetrics={setMetrics}
    setLogs={setLogs}
    setValidation={setValidation}

/>

            <main className="translation-container">

                <div className="translation-grid">

                    <ProjectSidebar />

                    <div className="translation-main">

                        <Stepper />

                        <Workspace

    assemblyCode={assemblyCode}
    setAssemblyCode={setAssemblyCode}

    cobolCode={cobolCode}
    setCobolCode={setCobolCode}

    metrics={metrics}
    logs={logs}
    validation={validation}

/>

                    </div>

                </div>

            </main>

        </div>

    );

}

export default Translation;