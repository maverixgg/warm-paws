import React, { use } from 'react';
import { Mail, Lock, User, LogOut, Loader, ArrowLeft, CheckCircle, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';

const PasswordReset = () => {
    const navigate = useNavigate()
    const { resetPass } = use(AuthContext)

    const handleReset = (e) => {
        e.preventDefault()
        const email = e.target.email.value
        resetPass(email).then(res => console.log(res)).catch((error) => {
            // const errorCode = error.code;
            const errorMessage = error.message;
            toast(errorMessage)
            // ..
        })
        window.open('https://mail.google.com/', '_blank');
    }
    return (
        <div className='py-16'>
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-2xl m-auto">
                <h2 className="text-3xl font-bold text-blue-700 mb-6">Reset Password</h2>
                <p className="text-gray-600 mb-6">
                    Enter the email address associated with your account to receive a password reset link.
                </p>

                {/* Form */}
                <form className="space-y-6" onSubmit={handleReset}>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="email"
                            name='email'
                            placeholder="Email Address"
                            // value={}
                            required
                            className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                    >Send Reset Link
                    </button>
                </form>

                {/* Back to Login */}
                <button
                    onClick={() => navigate('/auth/login')}
                    className="mt-6 text-sm text-blue-600 hover:text-blue-800 transition duration-200 flex items-center"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Login
                </button>
            </div>
        </div>
    );
};

export default PasswordReset;