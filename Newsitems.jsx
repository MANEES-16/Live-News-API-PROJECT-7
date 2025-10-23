// Newsitems.jsx
import React from 'react';

const Newsitems = (props) => {
  let { title, description, url, linkUrl, author, date, source } = props;
  return (
    <div className="card my-3">
      <img src={url ? url : "https://via.placeholder.com/150"} className="card-img-top" alt="news" />
      <div className="card-body">
        <h5 className="card-title">{title ? title : "Untitled"}</h5>
        <p className="card-text">{description ? description : "No description available."}</p>
        <p className="card-text"><small className="text-muted">By {author ? author : "Unknown"} on {new Date(date).toLocaleString()}</small></p>
        <p className="card-text"><small className="text-success">{source}</small></p>
        <a href={linkUrl} rel="noreferrer" target="_blank" className="btn btn-sm btn-primary">Read More</a>
      </div>
    </div>
  );
}

export default Newsitems;
