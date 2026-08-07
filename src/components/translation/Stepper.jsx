function Stepper() {

    return (

        <section className="stepper">

            <div className="step active">

                <div className="circle">

                    1

                </div>

                <div className="step-info">

                    <h4>Analyze Code</h4>

                    <p>Scan Assembly Instructions</p>

                </div>

            </div>

            <div className="line"></div>

            <div className="step">

                <div className="circle">

                    2

                </div>

                <div className="step-info">

                    <h4>Translate</h4>

                    <p>Convert To COBOL</p>

                </div>

            </div>

            <div className="line"></div>

            <div className="step">

                <div className="circle">

                    3

                </div>

                <div className="step-info">

                    <h4>Validate</h4>

                    <p>Verify Output</p>

                </div>

            </div>

        </section>

    );

}

export default Stepper;