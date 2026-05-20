import { Link } from 'react-router';
import { useState, useContext } from 'react'

import { useRegisterHook } from '../../Hooks/Auth/useAuth.register.hook'
import { AuthContext } from '../../Context/auth.context.jsx'

const Register = () => {
    const { formData, setFormData } = useContext(AuthContext)

    const { handleRegister, isLoading } = useRegisterHook();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleVerficationSubmit = async (e) => {
        e.preventDefault();
        await handleRegister(formData);
        setFormData({ 
            username: formData.username,
            email: formData.email,
            password: ""
        })
    }

    console.log("formData: ", formData);
    
    // show loading at register page
    if (isLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your Verification page...</h1>
                </div>
            </main>
        )
    }

    return (
        <div className='container-fluid'>

            <div className='d-flex justify-content-center align-items-center vh-100'>

                <form onSubmit={handleVerficationSubmit} className='w-25'>

                    <h1>Register</h1>

                    {/* register user name */}
                    <div className='mt-2'>
                        <label className='mb-2' htmlFor='username'>
                            User Name
                        </label>

                        <input
                            className='form-control'
                            type="username"
                            name='username'
                            id='username'
                            value={formData.username}
                            onChange={handleChange}
                            placeholder='Enter your Username'
                            autoComplete='username'
                            required
                        />
                    </div>

                    {/* register email */}
                    <div className='mt-2'>
                        <label className='mb-2' htmlFor='email'>
                            Email
                        </label>

                        <input
                            className='form-control'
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

                    {/* register password */}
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
                            autoComplete='new-password'
                            required
                        />
                    </div>

                    {/* Verify email and register */}
                    <div className='mt-4'>
                        <button className='btn btn-custom w-100'>Send Code</button>
                    </div>

                    {/* if want go to login page */}
                    <div className='mt-2'>
                        <p>Already have an account <Link className='custom-color' to={"/login"}>Login</Link></p>
                    </div>
                    
                </form>

            </div>

        </div>
    )
}

export default Register