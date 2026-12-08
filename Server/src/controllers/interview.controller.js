import { PDFParse } from 'pdf-parse';

import { generateInterviewReport, generateResumePdf } from '../services/ai.service.js';
import interviewReportModel from '../models/interviewReport.model.js';

/**
 * @description Generate an interview report for a candidate based on their resume, self description and the job description.
 */
export async function generateInterviewReportController(req, res) {
    if (!req.file) {
        return res.status(400).json({ message: "Please upload a PDF resume." });
    }

    let failureStage = "PDF parsing";

    try {
        const resumeContent = await new PDFParse(Uint8Array.from(req.file.buffer)).getText();
        const { selfDescription, jobDescription } = req.body;

        if (!resumeContent.text?.trim()) {
            return res.status(422).json({ message: "Could not extract text from the uploaded PDF." });
        }

        failureStage = "AI generation";
        const interviewReportByAI = await generateInterviewReport({
            resume: resumeContent.text,
            selfDescription,
            jobDescription
        });

        failureStage = "database save";
        const saveInterviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
            ...interviewReportByAI
        });

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport: saveInterviewReport
        });
    } catch (error) {
        console.error(`Interview report ${failureStage} failed:`, {
            message: error?.message,
            code: error?.code,
            status: error?.status ?? error?.statusCode
        });

        const statusCode = failureStage === "PDF parsing" ? 422
            : failureStage === "AI generation" ? 502
            : 500;
        return res.status(statusCode).json({
            message: failureStage === "PDF parsing"
                ? "Unable to read the uploaded PDF."
                : `Interview report failed during ${failureStage.toLowerCase()}.`
        });
    }
}

/**
 * @description Generate a PDF version of the interview report for a given interview ID.
 */
export async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params;

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });

    if (!interviewReport) {
        return res.status(404).json({ 
            message: "Interview report not found"
        });
    }

    return res.status(200).json({
        message: "Interview report retrieved successfully",
        interviewReport
    })
}

/**
 * @description Controller to get all interview reports for the logged in user.
*/
export async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select('-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillsGaps -preparationPlan');

    return res.status(200).json({
        message: "Interview reports retrieved successfully",
        interviewReports
    })
}

/**
 * @description Controller to generate resume PDF based on user self description and job description.
 */
export async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params;
    const interviewReport = await interviewReportModel.findById(interviewReportId);

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport;

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription });

    res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=Resume_${interviewReportId}.pdf`
    });

    res.send(pdfBuffer);
}