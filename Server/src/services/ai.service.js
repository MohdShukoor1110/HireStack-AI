/*
    docs: https://ai.google.dev/gemini-api/docs/quickstart
    npm i @google/genai
*/


import { GoogleGenAI } from '@google/genai';
// import { z } from 'zod';
// import { zodToJsonSchema } from 'zod-to-json-schema';
import puppeteer from 'puppeteer';
// import { Schema } from 'zod/v3';

import config from '../config/Config.js'

const ai = new GoogleGenAI({
    apiKey: config.GOOGLE_GENAI_API_KEY
});

const MODEL = 'gemini-2.5-flash-lite';

function createAiRequestError(operation, cause) {
    const causeMessage = cause instanceof Error ? cause.message : String(cause);
    const error = new Error(`Gemini ${operation} request failed: ${causeMessage}`);

    error.cause = cause;
    if (cause?.code !== undefined) {
        error.code = cause.code;
    }

    const status = cause?.status ?? cause?.statusCode;
    if (status !== undefined) {
        error.status = status;
    }

    return error;
}

async function generateJson({ operation, prompt, schema }) {
    let response;

    try {
        response = await ai.models.generateContent({
            model: MODEL,
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: schema
            }
        });
    } catch (cause) {
        throw createAiRequestError(operation, cause);
    }

    if (typeof response?.text !== 'string' || !response.text.trim()) {
        const error = new Error(`Gemini returned an empty response for ${operation}.`);
        error.code = 'AI_EMPTY_RESPONSE';
        throw error;
    }

    let result;
    try {
        result = JSON.parse(response.text);
    } catch (cause) {
        const error = new Error(`Gemini returned invalid JSON for ${operation}.`);
        error.code = 'AI_INVALID_JSON';
        error.cause = cause;
        throw error;
    }

    if (!result || typeof result !== 'object' || Array.isArray(result)) {
        const error = new Error(`Gemini returned an invalid response shape for ${operation}.`);
        error.code = 'AI_INVALID_RESPONSE';
        throw error;
    }

    return result;
}

const interviewReportSchema = {
    type: "object",
    properties: {

        matchScore: {
            type: "number",
            minimum: 0,
            maximum: 100,
            description: "A score between 0 and 100 indicating how well the candidate's profile matches the job describe",
        },

        technicalQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description: "The technical question that could be asked in the interview"
                    },
                    intention: {
                        type: "string",
                        description: "The intention of interviewer behind asking this question"
                    },
                    answer: {
                        type: "string",
                        description: "How to answer this question, what points to cover, what approach to take etc."
                    }
                },
                required: [ "question", "intention", "answer" ]
            },
            minItems: 5,
            maxItems: 10,
            description: "Technical questions that could be asked in the interview along with their intention and how to answer them"
        },

        behavioralQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description: "The behavioral question that could be asked in the interview"
                    },
                    intention: {
                        type: "string",
                        description: "The intention of interviewer behind asking this question"
                    },
                    answer: {
                        type: "string",
                        description: "How to answer this question, what points to cover, what approach to take etc."
                    }
                },
                required: [ "question", "intention", "answer" ]
            },
            minItems: 3,
            maxItems: 7,
            description: "Behavioral questions that could be asked in the interview along with their intention and how to answer them"
        },

        skillsGaps: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    skills: {
                        type: "string",
                        description: "The skill which the candidate is lacking"
                    },
                    severity: {
                        type: "string",
                        enum: ["Low", "Medium", "High"],
                        description: "The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances"
                    }
                },
                required: [ "skills", "severity" ]
            },
            minItems: 3,
            maxItems: 6,
            description: "List of skill gaps in the candidate's profile along with their severity"
        },

        preparationPlan: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    day: {
                        type: "number",
                        description: "The day number in the preparation plan, starting from 1"
                    },
                    focus: {
                        type: "string",
                        description: "The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."
                    },
                    tasks: {
                        type: "array",
                        items: {
                            type: "string",
                            description: "List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc."
                        }
                    }
                },
                required: [ "day", "focus", "tasks" ]
            },
            minItems: 5,
            maxItems: 10,
            description: "A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"  
        },

        title: {
            type: "string",
            description: "The title of the job for which the interview report is generated"
        }
    },
    required: [ "matchScore", "technicalQuestions", "behavioralQuestions", "skillsGaps", "preparationPlan", "title" ]
}

export async function generateInterviewReport ({ resume, selfDescription, jobDescription}) {
    const prompt = `Generate an interview report for a candidate with the following details:
        Resume: ${resume}
        Self Description: ${selfDescription}
        Job Description: ${jobDescription}
    `;

    return generateJson({
        operation: 'interview report generation',
        prompt,
        schema: interviewReportSchema
    });
};

async function generatePdfFromHtml( htmlContent ) {
    const browser = await puppeteer.launch();
    try {
        const page = await browser.newPage();
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

        return await page.pdf({
            format: 'A4', margin: {
                top: '20mm',
                bottom: '20mm',
                left: '15mm',
                right: '15mm'
            }
        });
    } finally {
        await browser.close();
    }
}

export async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = {
        type: "object",
        properties: {
            html: {
                type: "string",
                description: "The HTML content of the resume which can be converted to PDF format using libraries like puppeteer"
            }
        },
        required: [ "html" ]
    }

    const prompt = `Generate a resume for a candidate with the following details:
        Resume: ${resume},
        Self Description: ${selfDescription},
        Job Description: ${jobDescription},

        The response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
    `;

    const jsonContent = await generateJson({
        operation: 'resume generation',
        prompt,
        schema: resumePdfSchema
    });

    if (typeof jsonContent.html !== 'string' || !jsonContent.html.trim()) {
        const error = new Error('Gemini returned no HTML for the generated resume.');
        error.code = 'AI_INVALID_RESPONSE';
        throw error;
    }

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html);
    return pdfBuffer;
}