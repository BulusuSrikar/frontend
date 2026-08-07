function TerminalPanel({ logs }) {

    return (

        <div className="terminal-card">

            <div className="card-header">

                <h3>

                    Translation Console

                </h3>

            </div>

            <div className="terminal-body">

                {

                    logs.map((log,index)=>(

                        <div key={index}>

                            {log}

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default TerminalPanel;