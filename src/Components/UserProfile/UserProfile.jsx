import React, { use } from 'react';
import { Mail, User, Edit2 } from 'lucide-react';
import { AuthContext } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

// Custom CheckCircle for the badge, replacing the need for an external icon
const CheckCircle = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="m9 11 3 3L22 4" />
    </svg>
);

const UserProfile = ({ user }) => {

    const navigate = useNavigate()

    const { updateUser, setUser } = use(AuthContext)

    const handleUpdateClick = () => {
        document.getElementById('my_modal_1').showModal()
    };

    const handleUpdate = (e) => {
        e.preventDefault()
        const name = e.target.name.value
        const photo = e.target.photo.value

        updateUser({ displayName: name, photoURL: photo }).
            then(() => {
                setUser({ ...user, displayName: name, photoURL: photo })
                toast("Your account has been updated")
                navigate('/')
                return
            }).catch((e) => {
                console.log(e)
                setUser(user)
            })
    }

    return (
        <div className="bg-white p-8 md:p-10 rounded-xl shadow-2xl w-full max-w-sm mx-auto my-12 transition duration-300 hover:shadow-3xl">
            <div className="flex flex-col items-center">
                {/* User Image */}
                <div className="relative mb-6">
                    <img
                        className="w-32 h-32 object-cover rounded-full border-4 border-blue-500 shadow-lg"
                        src={user.photoURL}
                        alt={`Profile picture of ${user.displayName}`}
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/AAAAAA/000000?text=User" }}
                    />
                    {/* Status/Badge overlay (Optional styling detail) */}
                    <div className="absolute bottom-0 right-0 p-1 bg-green-500 rounded-full border-2 border-white">
                        <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                </div>

                {/* User Name */}
                <h1 className="text-xl font-extrabold text-gray-900 mb-1 flex items-center">
                    <User className="w-5 h-5 mr-2 text-blue-500" />
                    {user.displayName}
                </h1>

                {/* User Email */}
                <p className="text-gray-600 mb-6 flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    {user.email}
                </p>

                {/* Update Profile Button */}
                <button
                    onClick={handleUpdateClick}
                    className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-[1.01] active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                    <Edit2 className="w-5 h-5 mr-2" />
                    Update Profile
                </button>
                <dialog id="my_modal_1" className="modal">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg">Please provide new name and image url</h3>
                        <form className="card-body" onSubmit={handleUpdate}>
                            <fieldset className="fieldset">
                                <label className="label">Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    className="input w-full"
                                    placeholder="Name"
                                    required
                                />

                                {/* Photo URl  */}
                                <label className="label">Photo URl </label>
                                <input
                                    name="photo"
                                    type="text"
                                    className="input w-full"
                                    placeholder="Photo URl"
                                    required
                                />
                                <button type="submit" className="btn btn-neutral mt-4 w-full">
                                    Update
                                </button>
                            </fieldset>
                        </form>
                        <div className="modal-action">
                            <form method="dialog">
                                {/* if there is a button in form, it will close the modal */}

                                <button className="btn">Close</button>
                            </form>
                        </div>
                    </div>
                </dialog>
            </div>
        </div>
    );
};

export default UserProfile;