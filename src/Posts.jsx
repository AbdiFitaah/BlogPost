import { createContext, useState } from "react";

export const postContext = createContext();

const Posts = ({children}) => {

    const postsData = [
        { id: 1, title: "React Basics", content: "Learn the basics of React.js" },
        { id: 2, title: "React Router", content: "Using React Router for navigation" },
        { id: 3, title: "Hooks in React", content: "Understanding React Hooks" },
        { id: 4, title: "JavaScript Fundamentals", content: "Core concepts of JS" },
      ];

    const [ posts,setPosts ]= useState(postsData)

    function addPost(newPost) {
      setPosts(prevPosts => [...prevPosts, newPost]);
    }
    
   return (
    <postContext.Provider value={{posts,addPost}}>
        {children}
    </postContext.Provider>
   )

}

export default Posts

