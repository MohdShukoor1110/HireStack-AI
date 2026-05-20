import { Navigate } from 'react-router';

import { useGetMeHook } from '../Hooks/Auth/useAuth.getMe.hook'

const PublicRoute = ({ children }) => {
    const { data, isLoading } = useGetMeHook();

    if(isLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading...</h1>
                </div>
            </main>
        )
    }

    
    
    if(data?.user) {
        return <Navigate to={"/"} replace/>
    }

    return children;
}

export default PublicRoute;