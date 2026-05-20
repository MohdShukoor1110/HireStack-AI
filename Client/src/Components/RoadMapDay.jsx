export const RoadMapDay = ({ day }) => {
    return (
    <div className="card background-custom text-white shadow-sm border-light rounded mb-4 roadmap-day">

        {/* Header */}
        <div className="card-body pb-2">

            <div className="d-flex align-items-center gap-3 mb-3">

                {/* Day Badge */}
                <span className="roadmap-day badge px-3 py-2 fs-6 rounded-pill">
                    Day {day?.day}
                </span>

                {/* Focus */}
                <h3 className="text-white h5 mb-0 fw-semibold">
                    {day?.focus}
                </h3>

            </div>

            {/* Tasks */}
            <ul className="list-group list-group-flush">

                {day?.tasks?.map((task, i) => (
                    <li
                        key={i}
                        className="list-group-item bg-transparent border-0 px-0 d-flex align-items-start gap-3"
                    >

                        {/* Bullet */}
                        <span
                            className="bg-custom rounded-circle mt-2 flex-shrink-0"
                            style={{
                                width: "10px",
                                height: "10px"
                            }}
                        />

                        {/* Task Text */}
                        <span className="text-secondary">
                            {task}
                        </span>

                    </li>
                ))}

            </ul>

        </div>

    </div>
    )
}
