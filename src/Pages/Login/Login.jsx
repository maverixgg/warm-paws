import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { Eye, EyeOff } from 'lucide-react';



const Login = () => {
    const { login, signInGoogle } = use(AuthContext)
    const [error, setError] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const location = useLocation()

    const handleTogglePasswordShow = (event) => {
        event.preventDefault();
        setShowPassword(!showPassword);
    }

    const handleLogin = (e) => {
        e.preventDefault()
        const form = e.target
        const email = form.email.value
        const password = form.password.value
        login(email, password).then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            toast(user.email, "logged in")
            navigate(`${location.state ? location.state : '/'}`)
        })
            .catch((error) => {
                const errorMessage = error.message;
                setError(errorMessage)
            })
    }

    const handleGoogle = () => {
        signInGoogle().then(res => console.log(res))
        navigate('/')
    }

    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className="font-semibold text-2xl text-center">
                    Login your account
                </h2>
                <form className="card-body" onSubmit={handleLogin}>
                    <fieldset className="fieldset">
                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            placeholder="Email"
                            required
                        />
                        {/* passowrd  */}
                        <label className="label">Password</label>
                        <div className='relative'>
                            <input
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                className="input"
                                placeholder="Password"
                                required
                            />
                            <button
                                onClick={handleTogglePasswordShow}
                                className="btn btn-xs top-2 right-5 absolute">
                                {showPassword ? <EyeOff></EyeOff> : <Eye></Eye> }
                            </button>
                        </div>

                        <div>
                            <Link className="link link-hover" to='/passreset' >Forgot password?</Link>
                        </div>

                        {error && <p className="text-red-400 text-xs">{error}</p>}

                        <button type="submit" className="btn btn-neutral mt-4">
                            Login
                        </button>
                        <button onClick={handleGoogle} className="btn btn-neutral mt-4">
                            Sign In With Google
                        </button>
                        <p className="font-semibold text-center pt-5">
                            Dont't Have An Account ?{" "}
                            <Link className="text-secondary" to="/auth/register">
                                Register
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Login;