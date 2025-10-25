import React from 'react';
import { createBrowserRouter } from "react-router";
import App from '../App';

const router = createBrowserRouter([
  {
    path: "/",
    // element: <div>Hello World</div>,
    Component: App
  },
]);

export default router;