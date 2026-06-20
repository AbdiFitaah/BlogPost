import React, { useContext, useState } from 'react'
import { postContext } from './Posts';
import { useNavigate } from 'react-router';

const CreatePost = () => {
  const {posts,addPost }= useContext(postContext)
  const [title,setTitle]=useState();
  const [content,setContent ]=useState()
  const navigate = useNavigate()
  function submit(e){
    e.preventDefault();
    const lastId = posts.length;
    const data = {
      id: lastId+1,
      title:title,
      content:content
    }
    addPost(data);
    navigate("/");
  }
  return (
      <div className='bg-gray-200 w-200 m-auto p-3 mt-20 shadow-lg'>
        <h1 className='text-3xl text-center mb-3'>Create New Post</h1>
        <form onSubmit={submit} className=' '>

          <label >Title</label>
          <input onChange={(e)=>setTitle(e.target.value)} className='border border-gray-500 ml-10 rounded-l p-2 w-60 m-3' type="text" required/><br />
          <label >Content:</label>
          <textarea onChange={(e)=>setContent(e.target.value)} className=' border w-60 h-30 border-gray-500 p-3 m-3' required></textarea><br />
          <input className=' bg-blue-600 ml-55 text-white p-2 mb-2  cursor-pointer' type="submit" value="Create Post" />
        </form>
      </div>
  )
}

export default CreatePost