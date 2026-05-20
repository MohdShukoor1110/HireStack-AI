import { useContext, useState } from 'react'
import { AuthContext } from '../../Context/auth.context'

import { useVerificationHook } from '../../Hooks/Auth/useAuth.verifyEmail'

const Verification = () => {
    const { formData, setFormData } = useContext(AuthContext);

    const { handleVerification, isLoading } = useVerificationHook();

    const [OTP, setOTP] = useState("");

    const handleRegistrationSubmit = async (e) => {
        e.preventDefault();
        await handleVerification({ email: formData.email, otp: OTP });
        setFormData({
            username: "",
            email: "",
            password: ""
        });
        setOTP("");
    }

    if (isLoading) {
        return (
            <main className='container' >
                <div className='d-flex justify-content-center align-items-center' style={{height:"100vh"}}>
                    <h1>Loading your Login page...</h1>
                </div>
            </main>
        )
    }

    return (
        <div className='container-fluid'>

            <div className='d-flex justify-content-center align-items-center vh-100'>

                <form onSubmit={handleRegistrationSubmit} className='w-25'>
                    <div className='text-center'>
                        <h2>Verify Code</h2>
                        {formData.email && (<p className='mb-0'>Please enter the code which is sent to your email - <span style={{color: "pink"}}>{formData.email}</span></p>)}
                    </div>

                    {/* verification otp */}
                    <div className='mt-2'>
                        <label className='mb-2' htmlFor='otp'>
                            User Name
                        </label>

                        <input
                            className='form-control'
                            type="text"
                            name='otp'
                            id='otp'
                            value={OTP}
                            onChange={(e) => setOTP(`${e.target.value}`)}
                            placeholder='Enter OTP'
                            autoComplete='otp'
                            maxLength={6}
                            required
                        />
                    </div>

                    {/* registration button */}
                    <div className='mt-4'>
                        <button className='btn btn-custom w-100'>Verify Email</button>
                    </div>
                    
                </form>

            </div>

        </div>
    )
}

export default Verification