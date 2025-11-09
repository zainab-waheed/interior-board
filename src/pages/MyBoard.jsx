// src/pages/MyBoard.jsx
import React from 'react';
import './MyBoard.css';
import { FaTrashAlt } from 'react-icons/fa'; // 🟣 Stylish delete icon

function MyBoard({ boardImages = [], onRemoveImageFromBoard }) {
  const handleRemoveClick = (imageId) => {
    onRemoveImageFromBoard(imageId);
  };

  return (
    <div className="myboard-page-container">
      <div className="container py-5">
        {/* Header Text */}
        <h1 className="myboard-main-heading text-center">My Inspiration Board</h1>
        <p className="myboard-sub-heading text-center mb-5">
          Your saved design ideas in one place
        </p>

        {/* Image Grid */}
        <div className="row g-4 justify-content-center">
          {boardImages.length === 0 ? (
            <p className="text-center text-light mt-5 w-100">
              You haven't added any inspiration yet. Explore the Gallery!
            </p>
          ) : (
            boardImages.map((image) => (
              <div key={image.id} className="col-lg-5 col-md-6 col-sm-12">
                <div className="myboard-card">
                  <img
                    src={image.src}
                    alt={`Inspiration ${image.id}`}
                    className="img-fluid myboard-img"
                  />

                  {/* 🗑️ Stylish Remove Button */}
                  <button
                    className="myboard-remove-btn"
                    onClick={() => handleRemoveClick(image.id)}
                    aria-label="Remove image from board"
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default MyBoard;
