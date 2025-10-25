import React from 'react';
import { createBrowserRouter } from "react-router";
import App from '../App';
import Home from '../Pages/Home/Home';
import Services from '../Pages/Services/Services';
import Profile from '../Pages/Profile/Profile';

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
            Component: Services
        },
        {
            path: '/profile',
            Component: Profile
        }
    ]
  },
]);

export default router;