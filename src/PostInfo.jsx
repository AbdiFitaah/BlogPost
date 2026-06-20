import React, { useContext } from 'react';
import { useNavigate, useParams } from 'react-router';
import { postContext } from './Posts';

const PostInfo = () => {
  const { posts } = useContext(postContext);
  const { postInfo } = useParams();
  const navigate = useNavigate();

  const currentId = Number(postInfo);


  // waxa uu soo celinaa hal object. marka raadineysid 1 object  ayaa loo isticmalaa .find 
  const currentPost = posts.find((p) => p.id === currentId);

  function nextPost() {
    navigate(`/postInfo/${currentId + 1}`);
  }
  function previousPost() {
      navigate(`/postInfo/${currentId - 1}`);
  }
  return (
    <div className='w-200 bg-gray-200 m-auto mt-20 p-5' >
      <h1 className='text-l text-blue-500 p-1'>{currentPost.title}</h1>
      <h1 className='text-l text-blue-500 p-1'>{currentPost.content}</h1>
      <button
        onClick={previousPost}
        className={currentId ==1 ?"hidden":"bg-blue-400 p-2 mr-2"}
      >
        Previous
      </button>

      <button
        onClick={nextPost}
        className={currentId==posts.length ?"hidden":"bg-blue-400 p-2 m-2"}
        disabled={currentId==posts.length}
      >
        Next
      </button>
    </div>
  );
};

export default PostInfo;