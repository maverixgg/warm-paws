import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';

const Register = () => {

    const { createUser, setUser, updateUser } = use(AuthContext)
    const [passError, setPassError] = useState("")
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    const navigate = useNavigate()

    const handleRegister = (e) => {
        e.preventDefault()

        const form = e.target
        const name = form.name.value
        const photo = form.photo.value
        const email = form.email.value
        const password = form.password.value

        if (!passwordRegex.test(password)) {
            setPassError("Your Password should have atleast one uppercase and lowercase and length must be more than 6 characters")
            return
        }

        createUser(email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                // console.log(user)
                updateUser({displayName : name, photoURL: photo}).
                then(() => {
                    setUser({...user, displayName : name, photoURL: photo})
                    toast("Your account has been created")
                }).catch((e) => {
                    console.log(e)
                    setUser(user)
                })

                navigate('/')
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorCode, errorMessage)
                // ..
            })
    }

    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className="font-semibold text-2xl text-center">
                    Register your account
                </h2>
                <form className="card-body" onSubmit={handleRegister} >
                    <fieldset className="fieldset">
                        {/* Name  */}
                        <label className="label">Name</label>
                        <input
                            name="name"
                            type="text"
                            className="input"
                            placeholder="Name"
                            required
                        />


                        {/* Photo URl  */}
                        <label className="label">Photo URl </label>
                        <input
                            name="photo"
                            type="text"
                            className="input"
                            placeholder="Photo URl"
                            required
                        />

                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            placeholder="Email"
                            required
                        />

                        {/* password  */}
                        <label className="label">Password</label>
                        <input
                            name="password"
                            type="password"
                            className="input"
                            placeholder="Password"
                            required
                        />

                        {passError && <p className="text-xs text-error">{passError}</p>}

                        <button type="submit" className="btn btn-neutral mt-4">
                            Register
                        </button>
                        <p className="font-semibold text-center pt-5">
                            Allready Have An Account ?{" "}
                            <Link className="text-secondary" to="/auth/login">
                                Login
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Register;