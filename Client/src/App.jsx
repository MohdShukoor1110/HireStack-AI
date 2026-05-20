import { RouterProvider } from 'react-router'
import {Toaster} from 'react-hot-toast'

import { router } from './Routes/app.routes'

import { AuthProvider } from './Context/auth.context.jsx'

import './App.css'
function App() {

    return (
        <>
            <AuthProvider>
                <RouterProvider router={router}></RouterProvider>
                < Toaster />
            </AuthProvider>
        </>
    )
    
}

export default App
