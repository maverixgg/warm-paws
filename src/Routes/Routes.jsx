import React from 'react';
import { createBrowserRouter } from "react-router";
import App from '../App';
import Home from '../Pages/Home/Home';
import Services from '../Pages/Services/Services';
import Profile from '../Pages/Profile/Profile';
import Login from '../Pages/Login/Login';
import Register from '../Pages/Register/Register';
import AuthLayout from '../Pages/AuthLayout/AuthLayout';
import PrivateRoute from '../Provider/PrivateRoute';
import PasswordReset from '../Pages/PasswordReset/PasswordReset';

const router = createBrowserRouter([
  {
    path: "/",
    // element: <div>Hello World</div>,
    Component: App,
    children: [
        {
            index: true,
            loader: () => fetch('/jsondata.json').then(res => res.json()),
            Component: Home
        },
        {
            path: '/services',
            loader: () => fetch('/jsondata.json').then(res => res.json()),
            element: <PrivateRoute>
                <Services></Services>
            </PrivateRoute>
        },
        {
            path: '/profile',
            element: <PrivateRoute>
                <Profile></Profile>
            </PrivateRoute>
        },
        {
            path: '/auth',
            Component: AuthLayout,
            children: [
                {
                    path: '/auth/login',
                    Component: Login
                },
                {
                    path: '/auth/register',
                    Component: Register
                }
            ]
        },
        {
            path: '/passreset',
            Component: PasswordReset
        }
    ]
  },
]);

export default router;