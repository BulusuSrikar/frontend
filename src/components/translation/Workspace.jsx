import EditorPanel from "./EditorPanel";
import ValidationPanel from "./ValidationPanel";
import TerminalPanel from "./TerminalPanel";
import MetricsPanel from "./MetricsPanel";

function Workspace({

    assemblyCode,
    setAssemblyCode,

    cobolCode,
    setCobolCode,

    metrics,
    logs,
    validation,

}) {

    return (

        <div className="workspace">

            <div className="workspace-top">

                <EditorPanel
                    assemblyCode={assemblyCode}
                    setAssemblyCode={setAssemblyCode}
                    cobolCode={cobolCode}
                    setCobolCode={setCobolCode}
                />

                <ValidationPanel
                    validation={validation}
                    metrics={metrics}
                />

            </div>

            <div className="workspace-bottom">

                <TerminalPanel
                    logs={logs}
                />

                <MetricsPanel
                    metrics={metrics}
                />

            </div>

        </div>

    );

}

export default Workspace;