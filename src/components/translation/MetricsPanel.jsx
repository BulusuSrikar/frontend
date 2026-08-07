function MetricsPanel({ metrics }) {

    return (

        <div className="metrics-card">

            <h3>

                Translation Metrics

            </h3>

            <div className="metric">

                <span>Assembly Lines</span>

                <strong>{metrics.assemblyLines}</strong>

            </div>

            <div className="metric">

                <span>COBOL Lines</span>

                <strong>{metrics.cobolLines}</strong>

            </div>

            <div className="metric">

                <span>Dependencies</span>

                <strong>{metrics.dependencies}</strong>

            </div>

            <div className="metric">

                <span>Accuracy</span>

                <strong>{metrics.accuracy}</strong>

            </div>

            <div className="metric">

                <span>Time</span>

                <strong>{metrics.time}</strong>

            </div>

        </div>

    );

}

export default MetricsPanel;