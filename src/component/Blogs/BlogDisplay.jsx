import React, { useState } from 'react'
import './BlogDisplay.css'

const BlogDisplay = (props) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(props.title);

    const handleEditClick = () => {
        setIsEditing(true);
    };

    const handleSaveClick = () => {
        props.onEdit({ ...props, title: newTitle });
        setIsEditing(false);
    };

    return (
        <div className="blog-card" id={props.id}>
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                    />
                    <button onClick={handleSaveClick}>Save</button>
                </>
            ) : (
                <>
                    <h1 className="blog-title">{props.title}</h1>
                    <button onClick={handleEditClick}>Edit</button>
                </>
            )}
            <img className="blog-image" src={props.image} alt={props.title} />
            <p className="blog-desc">{props.desc}</p>
            <button onClick={props.onDelete}>Delete</button>
        </div>
    )
}

export default BlogDisplay