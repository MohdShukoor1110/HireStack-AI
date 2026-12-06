import axios from 'axios';

const api = axios.create({
    baseURL: 'https://hirestack-ai-backend.onrender.com/api/interview',
    withCredentials: true
})

/**
 * @description Service to generate interview report based on job description, self description and resume file.
 */
export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }) => {
    const formData = await new FormData();
    formData.append('jobDescription', jobDescription);
    formData.append('selfDescription', selfDescription);
    formData.append('resume', resumeFile);

    const response = await api.post('/', formData)

    console.log("Response Data: \n", response.data);
    return response.data;
}

/**
 * @description service to get interview report by interview id.
 */
export const getInterviewReportById = async (interviewId) => {

    // console.log("api interview interview id:", interviewId)
    const response = await api.get(`/report/${interviewId}`);

    return response.data;
}

/**
 * @description service to get all interview reports of logged in user.
 */
export const getAllInterviewReports = async () => {
    const response = await api.get('/');
    return response.data;
}

/**
 * @description Service to generate resume pdf based on user self description, resume content and job description.
 */
export const generateResumePdf = async ({ interviewReportId }) => {
    const response = await api.post(`/resume/pdf/${interviewReportId}`, null, {
        responseType: "blob"
    })

    return response.data;
}