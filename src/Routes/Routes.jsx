import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import HomeNews from "../components/HomeNews";
import Home from "../components/Home";


export const router = createBrowserRouter([
    {
        path : '/',
        element: <HomeLayout></HomeLayout>,
        
        children:[
            {
                path: "",
                Component:Home
            },
            {
                path:'/catagories/:id',
                loader: ()=> fetch('/news.json'),
                Component: HomeNews,

            }
        ]
        
    },
    {
        path : '/about',
        element: <h1>about file</h1>
    },
    {
        path : '/*',
        element: <h1>error 404</h1>
    },
])

 