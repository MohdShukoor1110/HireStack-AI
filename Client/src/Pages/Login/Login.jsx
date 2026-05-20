import { Link } from 'react-router';
import { useState } from 'react';

import { useLoginHook } from '../../Hooks/Auth/useAuth.login.hook'
import './Login.css'

const Login = () => {
    // login hook
    const { handleLogin, isLoading } = useLoginHook();

    // collect form data
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    // handle on change form data
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // handle on submit form data
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        await handleLogin(formData)
        setFormData({
            email: "",
            password: ""
        })
    };

    // show loading at login page
    if (isLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your Home Page...</h1>
                </div>
            </main>
        )
    }

    return (
        <div className='container-fluid'>

            <div className='d-flex justify-content-center align-items-center vh-100'>

                <form onSubmit={handleLoginSubmit} className='w-25' autoComplete='off'>

                    <h1>Login</h1>
                    
                    {/* login email */}
                    <div className='mt-2'>
                        <label className='mb-2' htmlFor='email'>
                            Email
                        </label>
                        <input
                            className='form-control text-dark'
                            type="email"
                            name='email'
                            id='email'
                            value={formData.email}
                            onChange={handleChange}
                            placeholder='Enter your email address'
                            autoComplete='email'
                            required
                        />
                    </div>

                    {/* login password */}
                    <div className='mt-2'>
                        <label className='mb-2' htmlFor='password'>
                            Password
                        </label>

                        <input
                            className='form-control'
                            type="password"
                            name='password'
                            id='password'
                            value={formData.password}
                            onChange={handleChange}
                            placeholder='Enter your password'
                            autoComplete='current-password'
                            required
                        />
                    </div>
                    
                    {/* login button */}
                    <div className='mt-4'>
                        <button 
                            className='btn btn-custom w-100'
                            type='submit'
                        >Login</button>
                    </div>
                    
                    {/* if want to go to register page */}
                    <div className='mt-2'>
                        <p>Don't have an account <Link className='custom-color' to={"/register"}>Register</Link></p>
                    </div>

                </form>

            </div>

        </div>
    )
}

export default Login