import React, { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate} from 'react-router';
import { AppContext } from '../Context/AppContext';
import Header from '../Components/Header';
import BlogDetails from '../Components/BlogDetails';
import Spinner from '../Components/Spinner';
import { baseUrl } from '../baseUrl';

const BlogPage = () => {

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState( [] );
  const location = useLocation();
  const navigation = useNavigate();
  const {setLoading, loading} = useContext(AppContext);

  const blogId = location.pathname.split("/").at(-1);
  const newBaseUrl = "https://codehelp-apis.vercel.app/api/";

  async function fetchRelatedBlogs() {
    setLoading(true);
    let url = `${newBaseUrl}get-blog?blogId=${blogId}`;

    try{
      const res = await fetch(url);
      const data = await res.json();
      setBlog(data.blog);
      setRelatedBlogs(data.relatedBlogs);
    }

    catch (error) {
      console.log("Error Occured in blogId Call.")
      setBlog(null);
      setRelatedBlogs( [] );
    }

    setLoading(false);

  }

  useEffect( () => {
    if(blogId) {
      fetchRelatedBlogs();
    }

  }, [location.pathname] );

  return (

    <div className='my-[100px]'>

      <Header/>

      <div className='w-11/12 mx-auto'>

        <button className='border-2 border-gray-300 py-1 px-4 rounded-md mb-6'
         onClick={ () => navigation(-1) } >
          Back
        </button>

      </div>

      {
        loading ?
        ( <Spinner/>) :
        blog ?
        ( <div>
          <BlogDetails post={blog} />

          <h2 className='text-2xl font-bold my-10'>Related Blogs</h2>

          <div className='flex flex-col gap-y-8'>

           {
              relatedBlogs.map( (post) => (
                <div key={post.id}>

                  <BlogDetails post={post} />
                </div>
              ) )
            }
          </div>
        </div>) :

        ( <div>

          <p>No Blog Found</p>

        </div> )

      }

    </div>

  )

}

export default BlogPage