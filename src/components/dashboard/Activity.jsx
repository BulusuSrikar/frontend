const Activity = () => {

    const activities = [

        {
            title: "payroll.asm translated",
            time: "Completed 2 minutes ago",
            color: "success",
        },

        {
            title: "AI analysis started",
            time: "banking_module.asm",
            color: "blue",
        },

        {
            title: "New project created",
            time: "Enterprise Migration",
            color: "orange",
        },

    ];

    return (

        <section className="activity">

            <div className="card">

                <div className="card-header">

                    <h3>Recent Activity</h3>

                </div>

                <div className="timeline">

                    {

                        activities.map((item) => (

                            <div
                                className="timeline-item"
                                key={item.title}
                            >

                                <div
                                    className={`timeline-dot ${item.color}`}
                                ></div>

                                <div>

                                    <h4>{item.title}</h4>

                                    <p>{item.time}</p>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

};

export default Activity;