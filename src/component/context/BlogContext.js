import React from "react";

const BlogContext = React.createContext({
    blogs:[],
    addBlog:(blog)=>{},
    editBlog:(blog)=>{},
    removeBlog:(id)=>{},

})

export default BlogContext;

