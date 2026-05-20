import { useState } from "react";

export const QuestionsCard = ({ q, index }) => {
    const [open, setOpen] = useState(false);

    return (
        <div key={index} className="card border-secondary bg-transparent text-white shadow-sm rounded mb-4 overflow-hidden">

            {/* Header */}
            <div className="card-body background-custom d-flex align-items-start gap-3 cursor-pointer" onClick={() => setOpen(o => !o)} style={{ cursor: "pointer" }}>

                {/* Question Index */}
                <span className="question-label badge rounded-pill px-3 py-2 mt-1" style={{ minWidth: "60px" }}>
                    Q{index + 1}
                </span>

                {/* Question */}
                <div className="flex-grow-1">
                    <h5 className="mb-0 fw-semibold ">
                        {q?.question}
                    </h5>
                </div>

                {/* Chevron */}
                <span className={`transition ${ open ? "rotate-180" : "" }`}
                    style={{
                        transition: "transform 0.3s ease",
                        transform: open ? "rotate(180deg)" : "rotate(0deg)"
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7 10l5 5 5-5z"/>
                    </svg>
                </span>
            </div>

            {/* Expandable Body */}
            {open && (
                <>
                    <hr className="m-0" />

                    <div className="card-body background-custom pt-4">

                        {/* Intention */}
                        <div className="mb-4">

                            <span className="question-intention badge mb-2 px-3 py-2">
                                Intention
                            </span>

                            <p className="text-secondary mb-0 lh-lg">
                                {q?.intention}
                            </p>

                        </div>

                        {/* Answer */}
                        <div>

                            <span className="question-answer badge mb-2 px-3 py-2">
                                Model Answer
                            </span>

                            <p className="text-secondary mb-0 lh-lg">
                                {q?.answer}
                            </p>

                        </div>

                    </div>
                </>
            )}
        </div>
    );
};