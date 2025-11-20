// src/pages/MyBoard.jsx

import React from 'react';
import './MyBoard.css';
import { FaTrashAlt } from 'react-icons/fa';
import { useSelector, useDispatch } from "react-redux";
import { removeImage } from "../redux/boardSlice";

function MyBoard() {

  const boardImages = useSelector((state) => state.board.images);
  const dispatch = useDispatch();

  const handleRemoveClick = (id) => {
    dispatch(removeImage(id));
  };

  return (
    <div className="myboard-page-container">
      <div className="container py-5">

        <h1 className="myboard-main-heading text-center">My Inspiration Board</h1>
        <p className="myboard-sub-heading text-center mb-5">
          Your saved design ideas in one place
        </p>

        <div className="row g-4 justify-content-center">
          {boardImages.length === 0 ? (
            <p className="text-center text-light mt-5 w-100">
              You haven't added any inspiration yet. Explore the Gallery!
            </p>
          ) : (
            boardImages.map((image) => (
              <div key={image.id} className="col-lg-4 col-md-6">
                <div className="myboard-card">
                  <img src={image.src} alt="" className="img-fluid myboard-img" />

                  <button
                    className="myboard-remove-btn"
                    onClick={() => handleRemoveClick(image.id)}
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
