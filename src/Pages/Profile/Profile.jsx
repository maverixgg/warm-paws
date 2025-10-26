import React, { use } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import UserProfile from '../../Components/UserProfile/UserProfile';

const Profile = () => {

    const { user } = use(AuthContext)
    console.log(user)

    return (
        <>
            {user && <UserProfile user={user} ></UserProfile>}
        </>
    );
};

export default Profile;