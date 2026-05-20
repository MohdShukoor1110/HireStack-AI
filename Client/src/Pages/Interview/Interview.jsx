import { useState } from 'react'
import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import "./Interview.css"
import { Navbar } from "../../Components/Navbar"
import { Header } from "../../Components/Header"
import { Footer } from "../../Components/Footer"
import { QuestionsCard } from '../../Components/QuestionsCard'
import { RoadMapDay } from '../../Components/RoadMapDay'
import { MatchScore } from '../../Components/MatchScore'

import { getInterviewReportById } from '../../Services/interview.api'

import { useGeneratePdfHook } from '../../Hooks/Interview/generateResumePDF.hook'

const NAV_ITEMS = [
    {
        id: 'technical',
        label: 'Technical Questions',
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>)
    },
    {
        id: 'behavioral',
        label: 'Behavioral Questions',
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>)
    },
    {
        id: 'roadmap',
        label: 'Road Map',
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>)
    },
];

const Interview = () => {
    const { interviewId } = useParams();

    const [activeNav, setActiveNav] = useState("technical")

    const { data, isLoading, isError } = useQuery({
        queryKey: ["report"],
        queryFn: () => getInterviewReportById(interviewId),
        retry: false,
        staleTime: 1000 * 60 * 5 // 5 mins
    })

    const { handleGenerateResumePdf, pdfIsLoading, pdfIsError } = useGeneratePdfHook();

    const handleGeneratePdfSubmit = async () => {
        console.log("handle generate pdf submit interview id :",interviewId)
        await handleGenerateResumePdf({ interviewReportId: interviewId })
    }

    const matchScoreText = data?.interviewReport?.matchScore >= 80 ? 'progress-text-high' : data?.interviewReport?.matchScore >= 60 ? 'progress-text-medium' : 'progress-text-low';

    if (isLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your interview Report...</h1>
                </div>
            </main>
        )
    }

    if (pdfIsLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your Ai Generated Resume Pdf...</h1>
                </div>
            </main>
        )
    }

    return (
        <div>
            <div className="container py-3">

                {/* Navbar Section */}
                < Navbar id={interviewId}/>

                {/* Header section */}
                < Header />

                {/* Main section  */}
                <div className="row g-3 pb-2">

                    {/* LEFT - Technical / Behavioral / Preparation Plan */}
                    <div className="col-lg-3">
                        <div className="p-3 card card-bg-custom border-secondary text-white rounded h-100 d-flex flex-column justify-content-between">

                            <div>
                            <h6>Sections</h6>
                            <hr />

                            {NAV_ITEMS?.map((item) => (
                                <button
                                    key={item?.id}
                                    className={`card bg-transparent  rounded text-white py-3 w-100 mb-2 ${activeNav === item?.id ? 'left-content-label-active' : ''}`}
                                    onClick={()=>setActiveNav(item?.id)}
                                >
                                    <div className='d-flex justify-content-center'>
                                        <div className='pe-1'>{item?.icon}</div>
                                        <div className='ps-1'>{item?.label}</div>
                                    </div>
                                </button>
                            ))}
                            </div>

                            <div>
                                <button className="button-custom btn mt-4 w-100" onClick={handleGeneratePdfSubmit}>
                                    <svg height={"0.8rem"} style={{ marginRight: "0.8rem" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path></svg>
                                    Generate Resume PDF
                                </button>
                            </div>
                            
                        </div>
                    </div>

                    {/* MIDDLE - Questions / Preparation Plan */}
                    <div className="col-lg-6">
                        <div className="p-3 card card-bg-custom border-secondary text-white rounded h-100">

                            {activeNav === 'technical' && (
                                <section>
                                    <div>
                                        <h2>Technical Questions <span className='badge badge-custom fs-6 text-secondary'>{data?.interviewReport?.technicalQuestions?.length} Questions</span></h2>
                                    </div>

                                    <hr />

                                    {data?.interviewReport?.technicalQuestions?.map((q, index) => (
                                        < QuestionsCard key={index} q={q} index={index} />
                                    ))}
                                </section>
                            )}

                            {activeNav === 'behavioral' && (
                                <section>
                                    <div className='content-header'>
                                        <h2>Behavioral Questions <span className='badge badge-custom fs-6 text-secondary'>{data?.interviewReport?.behavioralQuestions?.length} Questions</span></h2>
                                    </div>

                                    <hr />

                                    <div className='q-list'>
                                        {data?.interviewReport?.behavioralQuestions?.map((q, index) => (
                                            <QuestionsCard key={index} q={q} index={index}/>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {activeNav === 'roadmap' && (
                                <div>
                                    <div className='content-header'>
                                        <h2>Preparation Road Map <span className='badge badge-custom fs-6 text-secondary'>{data?.interviewReport?.preparationPlan?.length}-day Plan</span></h2>
                                    </div>

                                    <hr />

                                    <div className='roadmap-list'>
                                        {data?.interviewReport?.preparationPlan?.map((day, index) => (
                                            <RoadMapDay key={index} day={day} />
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>

                    {/* RIGHT PANEL - Match Score and Skill Gaps */}
                    <div className="col-lg-3">
                        <div className="d-flex flex-column gap-3 h-100">
                            
                            {/* Match Score */}
                            <div className="card card-bg-custom border-secondary rounded text-white p-3 h-auto">
                                <h6>Match Score</h6>
                                <hr />
                                <div className="h-auto" style={{height:"150px"}}>
                                    < MatchScore percentage={data?.interviewReport?.matchScore} />
                                    <p className={`${matchScoreText} text-center mt-2 mb-0`}>Strong match for this role.</p>
                                </div>
                            </div>
                            
                            {/* Skill Gaps */}
                            <div className="card card-bg-custom border-secondary rounded text-white p-3 flex-grow-1">
                                <h6>Skill Gaps</h6>

                                <hr />

                                <div className="d-flex flex-column gap-2 mt-3">
                                    {data?.interviewReport?.skillsGaps?.map((gap, i)=>(
                                        <div key={i} className={`p-2 card skills-border-${gap?.severity} text-center rounded skills-color-${gap?.severity}`}>{gap?.skills}</div>
                                    ))}
                                </div>

                            </div>

                        </div>
                    </div>

                </div>

                
                <hr />

                {/* Footer Section */}
                < Footer />

            </div>
        </div>
    )
}

export default Interview