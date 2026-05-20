import { useNavigate, useLocation } from 'react-router'

import { useLogoutHook } from '../Hooks/Auth/useAuth.logout.hook'
import { useLogoutAllHook } from '../Hooks/Auth/useAuth.logoutAll.hook';

export const Navbar = ({id}) => {
    const navigate = useNavigate();

    const location = useLocation();

    const { handleLogout, isLoading, isError } = useLogoutHook();
    const { handleLogoutAll, isLogoutAllError, isLogoutAllLoading } = useLogoutAllHook();
    
    const handleLogoutSubmit = async (e) => {
        e.preventDefault();
        await handleLogout()
    }

    const handleLogoutAllSubmit = async (e) => {
        e.preventDefault();
        await handleLogoutAll()
    }

    if (isLoading || isLogoutAllLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your Login Page...</h1>
                </div>
            </main>
        )
    }

    if (isError) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Something went wrong at Logging out User...</h1>
                    <p>Error: {isError}</p>
                </div>
            </main>
        )
    }

    return (
        <div className="card card-bg-custom border-secondary mb-2">
            <div className="d-flex flex column align-items-center justify-content-between p-3">
                
                {/* website logo */}
                <div className="ms-4">
                    <h4 className="mb-0 logo-color-custom">HireStack AI</h4>
                </div>

                <div className="me-4">

                    {/* back button  */}
                    {location.pathname.startsWith(`/interview/`)  && (<button className="btn btn-outline-primary rounded-pill" onClick={()=>{navigate("/")}}>Back to Home</button>)}

                    {/* logout button */}
                    <button onClick={handleLogoutSubmit} className="btn btn-outline-danger rounded-pill ms-3">Logout</button>

                    {/* logout all button */}
                    <button onClick={handleLogoutAllSubmit} className="btn btn-outline-danger rounded-pill ms-3">Logout From All Devices</button>

                </div>
            </div>
        </div>
    )
}