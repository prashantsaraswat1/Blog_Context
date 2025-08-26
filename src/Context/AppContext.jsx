import { createContext, useState } from "react";
import {baseUrl} from "../baseUrl";
import { useNavigate } from "react-router";


// Step:- 1  Creation of Context and Export it.

export const AppContext = createContext();

// Step:- 2  Creation of Provider And Apply it.

// Here Childern are App component because it written in AppContentProvider component in main.jsx file.

export default function AppContextProvider({children}) {
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(null);
    const navigate = useNavigate();

    // Filling Data From API

    const fetchBlogPosts = async (page = 1, tag=null, category) => {

        setLoading(true);

        let url = `${baseUrl}?page=${page}`;

        // API call

        if(tag) {
            url += `&tag=${tag}`;
        }

        if(category) {
            url += `&category=${category}`;
        }

        try {
            const res = await fetch(url);
            const data = await res.json();
            if (!data.posts || data.posts.length === 0)
              throw new Error("Something Went Wrong");
            console.log("Api Response", data);
            setPage(data.page);
            setPosts(data.posts);
            setTotalPages(data.totalPages);
          } catch (error) {
            console.log("Error in Fetching BlogPosts", error);
            setPage(1);
            setPosts([]);
            setTotalPages(null);
        }
        
          setLoading(false);
    };

    // Handle When Next and Previous button are clicked

    const handlePageChange = (page) => {
        navigate({search : `?page=${page}`});
        setPage(page);

    };

    // Here when user click on previous or next button for changing the page, the handlePageChange function call and it
    //  setPage to page and call fatchBlogPosts function which gives the page content according to given page.

    // Here value show an Object which contain all the required data.

    const value = {
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        handlePageChange
    };

    // Return the AppContextProvider  ( Its A very Important Part and remember its syntax.)

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>;

    // Here we passes all the values written in value variable to the children ( or App component) and here we know call value
    //  as context or snapshot of data.
}
