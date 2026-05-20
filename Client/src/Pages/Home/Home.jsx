import { useState } from 'react'
import { useNavigate } from 'react-router'

import "./Home.css"
import { Navbar } from '../../Components/Navbar'
import { Header } from '../../Components/Header'
import { Footer } from '../../Components/Footer'

import { useGenerateReportHook } from '../../Hooks/Interview/generateReport.hook'
import { useGetAllReportsHook } from '../../Hooks/Interview/getAllReports.hook'

const Home = () => {
    const navigate = useNavigate();

    // to navigate form reports to interview report
    const handleClick = (reportId) => {
        navigate(`/interview/${reportId}`)
    }

    // generate interview report
    const { handleGenerateReport, generateIsLoading, generateIsError } = useGenerateReportHook();

    // get all reports data
    const { data, getIsLoading, getIsError } = useGetAllReportsHook();

    // form data
    const [resume, setResume] = useState(null);
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");

    // handle remume upload
    const handleFileUpload = (e) => {
        e.preventDefault();
        const resumeFile = e.target.files[0]
        if (!resumeFile) {
            console.log("No file found/uploaded...")
            return
        }
        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ]
        if (!allowedTypes) {
            console.error("Only PDF and DOCX files allowed...")
            return
        }
        setResume(resumeFile)
    }

    // handle Jd, Resume, Sd Sumbmit
    const handleReportDataSubmit = async (e) => {
        e.preventDefault();
        await handleGenerateReport({
            jobDescription: jobDescription,
            selfDescription: selfDescription,
            resumeFile: resume
        })
        setResume(null)
        setSelfDescription("")
        setJobDescription("")
    }

    // format date
    const formatCreatedAt = (timestamp) => {
        const date = new Date(timestamp);
        const dateString = date.toLocaleDateString('en-GB');
        const timeString = date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        return `${dateString} ${timeString}`;
    }

    // show loading at generating interview report
    if (generateIsLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your Interview Report...</h1>
                </div>
            </main>
        )
    }
    
    // show loading at loading interview reports
    if (getIsLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your Interview Reports...</h1>
                </div>
            </main>
        )
    }

    return (
        <div>
            <div className="container py-4 vh-100">

                {/* NavBar Section */}
                < Navbar />

                {/* Header Section */}
                < Header />

                {/* Main Form Section */}
                <div className="card card-bg-custom border-secondary p-4 mb-4 h-auto">
                    <div className="row g-4 justify-content-evenly">

                        {/* Left: Job Description */}
                        <div className="col-md-5 text-white">
                            <div>
                                <span className='me-2'>
                                    <svg className='mb-1 job-profile-svg-color' xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                </span>
                                <label className="form-label" htmlFor='job-description'>Job Description</label>
                            </div>
                            <textarea 
                                onChange={(e)=>{setJobDescription(e.target.value)}}
                                id='job-description'
                                name='job-description'
                                value={jobDescription}
                                className="form-control border-secondary input-bg-custom"
                                rows="8"
                                placeholder={"Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"}
                            ></textarea>
                        </div>

                        <div className="col-2 vr p-0 mx-1 text-secondary"></div> 

                        {/* Right: Resume + Self Description */}
                        <div className="col-md-5 d-flex flex-column gap-3">

                            <div className='d-flex text-white'>
                                <span className='me-2'>
                                    <svg className='mb-1 job-profile-svg-color' xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                </span>
                                <p className='mb-0'>Your Profile</p>
                            </div>

                            {resume && (
                                <div className='text-white'>
                                    <div className='d-flex justify-content-between'>
                                        <p className='mb-0'>Your File: <span className='resume-name'>{resume.name}</span></p>

                                        <button className='btn text-white p-0 p-1' onClick={()=>setResume(null)}>x</button>
                                    </div>
                                </div>
                            )}  

                            <div>
                                <label className="text-white mb-2">Resume PDF</label>
                                <div className='hover-effect card border-secondary bg-transparent p-2 text-secondary text-center input-bg-custom'>
                                <label htmlFor="resume">
                                    <div className='dropzone mt-2 resume-input'>
                                        <span className='dropzone-icon'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                        </span>
                                        <h6 className='dropzone-title'>Click to upload or drag &amp; drop</h6>
                                        <p className='dropzone-subtitle'>PDF or DOCX (Max 3MB)</p>
                                        <input onChange={handleFileUpload} hidden type="file" id='resume' name='resume' accept='.pdf,.doc,.docx'  />
                                    </div>
                                </label>
                                </div>
                            </div>

                            < hr className='my-1' />

                            <div className='text-white'>
                                <label className="form-label" htmlFor='self-description'>Self Description</label>
                                <textarea 
                                    onChange={(e)=>setSelfDescription(e.target.value)}
                                    className="form-control border-secondary input-bg-custom"
                                    id='self-description'
                                    value={selfDescription}
                                    rows="4"
                                    placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy"
                                ></textarea>
                            </div>

                        </div>
                    </div>
                    <hr />

                    {/* Button */}
                    <div className="d-flex justify-content-between mt-4">
                        <span className='footer-info'>AI-Powered Strategy Generation &bull; Approx 30s</span>
                        <button onClick={handleReportDataSubmit} className="button-custom btn px-3">
                            <svg className='pb-1 me-2' xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                            Generate Interview Report
                        </button>
                    </div>
                </div>

                {/* Reports Section */}
                {(data?.interviewReports?.length > 1) && (
                    <div>
                        <h3>My Recent Interview Reports</h3>
                    </div>
                )}
                <div className='row row-cols-4 justify-content-center'>
                    {data?.interviewReports?.map((report)=>(
                        <div
                            key={report?._id}
                            className='reports-hover-effect card reports-bg-custom border-secondary text-secondary col p-3 text-center m-2' 
                            onClick={() => handleClick(report?._id) }
                        >
                            <h5>{report?.title || "Untitled Position"}</h5>
                            <h6 className='m-0'>{formatCreatedAt(report?.createdAt)}</h6>
                            <p className='reports-match-score'>Match Score: {report?.matchScore}</p>
                        </div>
                    ))}
                </div>

                <hr />

                {/* Footer Section */}
                < Footer />

            </div>
        </div>
    )
}

export default Home