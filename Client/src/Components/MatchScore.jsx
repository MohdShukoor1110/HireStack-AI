import React from 'react'

export const MatchScore = ({ percentage = 75 }) => {
    const radius = 70;
    const strokeWidth = 10;

    // Total circle length
    const circumference = 2 * Math.PI * radius;

    // Progress calculation
    const offset = circumference - (percentage / 100) * circumference;

    const matchScoreRing = percentage >= 80 ? 'progress-high' : percentage >= 60 ? 'progress-medium' : 'progress-low';

    return (
        <div className="d-flex justify-content-center align-items-center">
        <div
            style={{
            position: "relative",
            width: "160px",
            height: "160px"
            }}
        >
            <svg
            width="160"
            height="160"
            style={{ transform: "rotate(-90deg)" }}
            >
            {/* Background Circle */}
            <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="#2c2c2c"
                strokeWidth={strokeWidth}
            />

            {/* Progress Circle */}
            <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                className={matchScoreRing}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{
                transition: "stroke-dashoffset 0.5s ease"
                }}
            />
            </svg>

            {/* Percentage Text */}
            <div
            className="d-flex justify-content-center align-items-center"
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                fontSize: "24px",
                fontWeight: "bold",
                color: "white"
            }}
            >
            {percentage}%
            </div>
        </div>
        </div>
    );
}
