import React, { useContext } from 'react'
import { AppContext } from '../Context/AppContext'
import BlogDetails from './BlogDetails';
import Spinner from "../Components/Spinner"

const Blogs = () => {

    // Step:-3  Consuming the Data.

    const {posts, loading} = useContext(AppContext);  // Here we retrive the loading data from AppContext Value Variable.
 
  return (
    
        <div className='my-[100px]'>

            <div className='flex flex-col gap-y-10 my-4'>

                {loading ? (

                        <Spinner/>

                    ) :

                    posts.length === 0 ? (

                            <p className='font-bold text-3xl text-center my-[200px]'>No Blogs Found !</p>

                    ) :

                    (
                        posts.map((post) => (
                            <BlogDetails key={post.id} post={post} />
                        ))

                    )

                }

            </div>

        </div>

    )

}

export default Blogs