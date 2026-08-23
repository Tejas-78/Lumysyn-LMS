import React from "react"
import {createBrowserRouter,RouterProvider, NavLink} from 'react-router-dom'

export default function Navbar(){

    const router  = createBrowserRouter(
        {path:'/',element:<Register/>}
    )
    return(
        <>
        <div>
            <span>Instructor</span>
            <span>Student</span>
            <span>Regigister</span>
        </div>
        </>
    )
}