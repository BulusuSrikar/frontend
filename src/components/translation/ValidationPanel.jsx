import {

    FaCircleCheck,
    FaClock,

} from "react-icons/fa6";

function ValidationPanel({

    validation,
    metrics,

}) {

    const Item = ({ ok, text }) => (

        <div className={`validation ${ok ? "success" : "pending"}`}>

            {

                ok ?

                <FaCircleCheck />

                :

                <FaClock />

            }

            {text}

        </div>

    );

    return (

        <aside className="right-panel">

            <div className="validation-card">

                <div className="card-header">

                    <h3>

                        Validation

                    </h3>

                    <span className="badge">

                        LIVE

                    </span>

                </div>

                <div className="validation-list">

                    <Item
                        ok={validation.syntax}
                        text="Syntax Validation"
                    />

                    <Item
                        ok={validation.variables}
                        text="Variable Mapping"
                    />

                    <Item
                        ok={validation.dependencies}
                        text="Dependency Analysis"
                    />

                    <Item
                        ok={validation.business}
                        text="Business Rules"
                    />

                </div>

                <div className="mini-stats">

                    <div>

                        <h2>

                            {metrics.accuracy}

                        </h2>

                        <span>

                            Accuracy

                        </span>

                    </div>

                    <div>

                        <h2>

                            {metrics.time}

                        </h2>

                        <span>

                            Time

                        </span>

                    </div>

                </div>

            </div>

        </aside>

    );

}

export default ValidationPanel;