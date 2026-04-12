import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import About from "../pages/About";
import Login from "../pages/Login";
import {  adminRoutes } from "./admin.routes";

const router = createBrowserRouter([
  {
    path:'/',
    element:<App></App>,
    children:[
      {
        path:'about',
        element:<About></About>
      }
    ]
  },
  {
    path:'/admin',
    element:<App></App>,
    children:adminRoutes,
  },
  {
    path:'/login',
    element:<Login></Login>
  }

])

export default router;