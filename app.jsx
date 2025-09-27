import React from 'react';

const LibraryManagement = () => {
  return (
    <div className="library">
      <h2>Library Management</h2>
      <input type="text" className="search" placeholder="Search by title or author" />
      <div className="add-form">
        <input type="text" placeholder="New book title" />
        <input type="text" placeholder="New book author" />
        <button>Add Book</button>
      </div>
      <div className="book-list">
        <div className="book-item">
          <p>1984 by George Orwell</p>
          <button>Remove</button>
        </div>
        <div className="book-item">
          <p>The Great Gatsby by F. Scott Fitzgerald</p>
          <button>Remove</button>
        </div>
        <div className="book-item">
          <p>To Kill a Mockingbird by Harper Lee</p>
          <button>Remove</button>
        </div>
      </div>
    </div>
  );
};

export default LibraryManagement;

// Use the same CSS as provided in the HTML example, either via a CSS file or styled-components/CSS-in-JS if preferred.