import React, { Fragment, useContext } from 'react'
import BlogContext from '../context/BlogContext'
import BlogDisplay from './BlogDisplay';
import "./BlogDisplay.css"

const Blogs = () => {
    const BlogCtxt = useContext(BlogContext);
    const { blogs, removeBlog, editBlog } = BlogCtxt;

    const Blogs = <div className='blog-row'>
        {blogs.map((blog)=> 
            <BlogDisplay
                key={blog.id}
                id={blog.id} 
                title={blog.title} 
                desc={blog.description} 
                image={blog.image}
                onEdit={editBlog}
                onDelete={()=>removeBlog(blog.id)}
            />
        )}
    </div>

    return (
        <Fragment>
            {Blogs}
        </Fragment>
    )
}

export default Blogs