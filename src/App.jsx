import { useContext, useEffect } from 'react'
import './App.css'
import { AppContext } from './Context/AppContext'
import { useLocation, useSearchParams } from 'react-router'
import { Routes, Route } from 'react-router'
import Home from './Pages/Home'
import BlogPage from './Pages/BlogPage'
import TagPage from './Pages/TagPage'
import CategoryPage from './Pages/CategoryPage'

function App() {

  const {fetchBlogPosts} = useContext(AppContext);

  const [serachParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  useEffect( () => {
    
    const page = serachParams.get("page") ?? 1;

    if(location.pathname.includes("tags") ) {

      // Here we find the tag value and Its mean Tag page should be show.

      const tag = location.pathname.split("/").at(-1).replaceAll("-"," ");    // Here we extract the tag page 

      fetchBlogPosts(Number(page), tag);
    }

    else if(location.pathname.includes("categories") ) {

      // Here we find the category value and Its mean category page should be show.

      const category = location.pathname.split("/").at(-1).replaceAll("-"," "); 

      fetchBlogPosts(Number(page), null, category);
    }

    else {

      // If we don,t have tag and category call so we just normal call here.

      fetchBlogPosts(Number(page) );
    }

  }, [location.pathname, location.search] );



  return (
    // <div className='w-full h-full flex flex-col items-center justify-center gap-x-1'>

    //   <Header/>

    //   <Blogs/>

    //   <Pagination/>

    // </div>

    <Routes>

      <Route path="/" element = {<Home/>} />

      <Route path="/blog/:blogId" element = {<BlogPage/>} />

      <Route path="/tags/:tag" element = {<TagPage/>} />

      <Route path="/categories/:category" element = {<CategoryPage/>} />

      {/* Here :blogId, :tag, :category all are Dynamic Parameters. */}

    </Routes>

  );

}

export default App
