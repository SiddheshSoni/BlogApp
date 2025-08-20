import React, { useState } from 'react'
import BlogContext from './BlogContext'

const BlogProvider = (props) => {
    const[blogs, setBlogs] = useState([]);

    const addBlogHandler=(blog)=>{
        setBlogs([...blogs, blog]);
        // console.log(blogs)
    };

    const editBlogHandler = (updatedBlog) => {
        setBlogs(prev =>
            prev.map(blog =>
                blog.id === updatedBlog.id ? updatedBlog : blog
            )
        )
    }
    const removeBlogHandler=(id)=>{
        setBlogs((prev)=>{
            return prev.filter(blog => blog.id !== id)
        })
    };

    const BlogContextValue ={
        blogs:blogs,
        addBlog:addBlogHandler,
        editBlog:editBlogHandler,
        removeBlog:removeBlogHandler,
    };

    return <BlogContext.Provider value={BlogContextValue}>
        {console.log(blogs)}
        {props.children}
    </BlogContext.Provider>
}

export default BlogProvider;