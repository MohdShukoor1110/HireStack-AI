import mongoose from 'mongoose';

const technicalQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [ true, "Technical question is required" ]
    },
    intention: {
        type: String,
        required: [ true, "Intention is required" ]
    },
    answer: {
        type: String,
        required: [ true, "Answer is required" ]
    }
}, { _id: false });

const behavioralQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [ true, "Behavioral question is required" ]
    },
    intention: {
        type: String,
        required: [ true, "Intention is required" ]
    },
    answer: {
        type: String,
        required: [ true, "Answer is required" ]
    }
},{ _id: false });

const skillsGapsSchema = new mongoose.Schema({
    skills: {
        type: String,
        required: [ true, "Skill is required" ]
    },
    severity: {
        type: String,
        enums: ["Low", "Medium", "High"],
        required: [ true, "Severity is required" ]
    }
}, { _id: false });

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [ true, "Day is required" ]
    },
    focus: {
        type: String,
        required: [ true, "Focus is required" ]
    },
    tasks: [ {
        type: String,
        required: [ true, "Tasks are required" ]
    } ]
});

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [ true, "Job description is required for an interview report" ]
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestions: [ technicalQuestionsSchema ],
    behavioralQuestions: [ behavioralQuestionsSchema ],
    skillsGaps: [ skillsGapsSchema ],
    preparationPlan: [ preparationPlanSchema ],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    title: {
        type: String,
        required: [ true, "Title is required for an interview report" ]
    }
}, { timestamps: true });

const interviewReportModel = mongoose.model('InterviewReport', interviewReportSchema);

export default interviewReportModel;