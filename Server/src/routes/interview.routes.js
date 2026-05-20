import express from 'express';

import { authUser } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/file.middleware.js';
import { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController } from '../controllers/interview.controller.js'

const interviewRouter = express.Router();

/**
 * @route POST /api/interview/
 * @description Generate an interview report for a candidate based on their resume, self description and the job description.
 * @access private
 */
interviewRouter.post("/", authUser, upload.single('resume'), generateInterviewReportController);

/**
 * @route GET /api/interview/report/:interviewId
 * @description Get the interview report by interviewId.
 * @access private
 */
interviewRouter.get("/report/:interviewId", authUser, getInterviewReportByIdController);

/**
 * @route GET /api/interview/
 * @description Get all interview reports for the authenticated user or logged in user.
 * @access private
 */
interviewRouter.get("/", authUser, getAllInterviewReportsController);

/**
 * @route GET /api/interview/resume/pdf/:interviewReportId
 * @description Generate resume pdf on the basic of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post('/resume/pdf/:interviewReportId', authUser, generateResumePdfController);

export default interviewRouter;