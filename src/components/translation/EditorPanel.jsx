import Editor from "@monaco-editor/react";

import {
    FaMicrochip,
    FaCode,
    FaCopy,
    FaTrash,
    FaDownload,
} from "react-icons/fa6";

import { useState } from "react";

function EditorPanel({

    assemblyCode,

    setAssemblyCode,

    cobolCode,

}) {

    const [assembly, setAssembly] = useState(`* Assembly Source

MVC FIELD1,FIELD2
L R1,VALUE
A R1,TOTAL
ST R1,RESULT
BR R14
`);

    const [cobol] = useState(`*> COBOL Output

IDENTIFICATION DIVISION.
PROGRAM-ID. SAMPLE.

DATA DIVISION.

WORKING-STORAGE SECTION.

01 FIELD1 PIC X(10).
01 FIELD2 PIC X(10).

PROCEDURE DIVISION.

MOVE FIELD2 TO FIELD1.

STOP RUN.
`);

    return (

    <div className="editor-grid">

        {/* Assembly */}

        <div className="editor-card">

            <div className="editor-header">

                <div className="editor-title">

                    <FaMicrochip />

                    Assembly Source

                </div>

                <div className="editor-actions">

                    <button>

                        <FaCopy />

                    </button>

                    <button>

                        <FaTrash />

                    </button>

                </div>

            </div>

            <Editor
                height="500px"
                defaultLanguage="plaintext"
                theme="vs-dark"
                value={assemblyCode}

                onChange={(value)=>setAssemblyCode(value || "")}
                options={{
                    fontSize:15,
                    minimap:{enabled:false},
                    automaticLayout:true,
                    wordWrap:"on",
                }}
            />

        </div>

        {/* COBOL */}

        <div className="editor-card">

            <div className="editor-header">

                <div className="editor-title">

                    <FaCode />

                    COBOL Output

                </div>

                <div className="editor-actions">

                    <button>

                        <FaCopy />

                    </button>

                    <button>

                        <FaDownload />

                    </button>

                </div>

            </div>

            <Editor
                height="500px"
                defaultLanguage="plaintext"
                theme="vs-dark"
                value={cobolCode}
                options={{
                    readOnly:true,
                    fontSize:15,
                    minimap:{enabled:false},
                    automaticLayout:true,
                    wordWrap:"on",
                }}
            />

        </div>

    </div>

);

}

export default EditorPanel;