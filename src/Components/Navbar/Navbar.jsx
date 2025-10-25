import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from "../../assets/logobg-removebg-preview.png"

const Navbar = () => {
    const navLinks = <>
        <NavLink to='/' className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500"}>Home</NavLink>
        <NavLink to='/services' className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500"} >Services</NavLink>
        <NavLink to='/profile' className={({ isActive }) => isActive ? "text-blue-500 font-bold" : "text-gray-500"} >My Profile</NavLink>
    </>

    return (
        <div className=" bg-base-100 shadow-sm">
            <div className='max-w-11/12 m-auto navbar p-0'>
                <div className="navbar-start">
                    <Link to='/' className='flex items-center'>
                        <h1 className='text-lg font-bold'>Warm</h1>
                        <img src={logo} alt="" className='max-w-[80px] rounded-full' />
                        <h1 className='text-lg font-bold'>Paws</h1>
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-6 text-[16px] font-bold">
                        {navLinks}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn">Login</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;