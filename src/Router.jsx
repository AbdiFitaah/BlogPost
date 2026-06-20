import { createBrowserRouter } from "react-router"
import App from "./App"
import Home from './Home'
import Login from './Login'
import CreatePost from "./CreatePost"
import Protected from "./Protected"
import PostInfo from "./PostInfo"

const router = createBrowserRouter([
    {
        path: '/',
        element: < App />,
        children: [
            {
                index: true,
                element: < Home />
            },
            {
                path: 'login',
                element:(<Protected element={< Login />}></Protected>)
            },
            {
                path: 'post',
                element:(<Protected element={< CreatePost />}></Protected>)
            },
            {
                path: 'postInfo',
                element:(<Protected element={< PostInfo />}></Protected>)
            },,
            {
                path: 'postInfo/:postInfo',
                element:(<Protected element={< PostInfo />}></Protected>)
            }
           
        ]
    }
])
export default router