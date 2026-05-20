import { createBrowserRouter } from 'react-router';

import Login from '../Pages/Login/Login.jsx';
import Register from '../Pages/Register/Register.jsx';

import Home from '../Pages/Home/Home.jsx';
import Verification from '../Pages/Verification/Verification.jsx';
import Interview from '../Pages/Interview/Interview.jsx';

import ProtectedRoute from './app.protectedRoute.jsx';
import PublicRoute from './app.publicRoute.jsx';


export const router = createBrowserRouter([
    {
        path: '/login',
        element: <PublicRoute>< Login /></PublicRoute>
    },
    {
        path: '/register',
        element: <PublicRoute>< Register /></PublicRoute>
    },
    {
        path: '/register/verification',
        element: <PublicRoute>< Verification /></PublicRoute>
    },
    {
        path: '/',
        element: <ProtectedRoute>< Home /></ProtectedRoute>
    },
    {
        path: '/interview/:interviewId',
        element: <ProtectedRoute>< Interview /></ProtectedRoute>
    }
]);