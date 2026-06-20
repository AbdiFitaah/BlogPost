import React, { useContext, useEffect, useState } from 'react'
import { postContext } from './Posts'
 import { Link, useLocation, useNavigate } from 'react-router'

const Home = () => {
    const navigate = useNavigate();
    const location = useLocation()
    const query= new URLSearchParams(location.search);

    const { posts }= useContext(postContext);
    const searchterm =query.get("postInfo") || "";
    const [ search, setSearch ] = useState(searchterm);

    useEffect(() => {
      if (search) {
        navigate(`?postInfo=${search}`);
      } else {
        navigate("");
      }
    }, [search, navigate]);

    const filterPost = posts.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  return (
    <div className='bg-white shadow-xl w-200 m-auto p-5 mt-20'>
      <input value={search} onChange={(e)=>setSearch(e.target.value)} className='p-3.5 w-150 border border-gray-400 rounded-2xl' type="text" placeholder='Search' />
      <ul>
          {
            filterPost.length==0?(
              <li className='text-red-500 text-2xl mt-4'> Empty No data Info </li>
            ):(
              filterPost.map((p)=>(
                <li key={p.id} className='text-blue-400 hover:underline  text-xl mt-3.5'>

                      <Link to={`/postInfo/${p.id}`}> {p.title}</Link>
                  
                  </li>
              ))
            )
          }
      </ul>
      
    </div>
  )
}

export default Home