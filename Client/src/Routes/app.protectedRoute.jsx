import { Navigate } from 'react-router';

import { useGetMeHook } from '../Hooks/Auth/useAuth.getMe.hook'

const ProtectedRoute = ({ children }) => {
    const { data, isLoading, isError } = useGetMeHook();
    console.log("isError: ", isError)

    if(isLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading...</h1>
                </div>
            </main>
        )
    }
    
    if(data?.user === null || isError) {
        return <Navigate to={"/login"} replace/>
    }

    return children;
}

export default ProtectedRoute;