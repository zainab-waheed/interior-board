// src/pages/Gallery.jsx

import React, { useState, useEffect } from 'react';
import './Gallery.css';

// 🔑 Images are in public/images/ folder, so no direct imports needed in JSX.
//    We reference them directly by their public URL path.

// Images array with category and public URL path
const allGalleryImages = [
    { id: 1, src: '/images/pic1.jpg', category: 'Living Room' },
    { id: 2, src: '/images/pic2.jpg', category: 'Bed Room' },
    { id: 3, src: '/images/pic3.jpg', category: 'Living Room' },
    { id: 4, src: '/images/pic4.jpg', category: 'Living Room' }, // Ensure all picX.jpg are unique
    { id: 5, src: '/images/pic5.jpg', category: 'Office' },
    { id: 6, src: '/images/pic6.jpg', category: 'Bed Room' },
    { id: 7, src: '/images/pic7.jpg', category: 'Kitchen' },
    { id: 8, src: '/images/pic8.jpg', category: 'Bed Room' },
    { id: 9, src: '/images/pic9.jpg', category: 'Living Room' },
];

function Gallery({ onAddImageToBoard, boardImages }) {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [filteredImages, setFilteredImages] = useState(allGalleryImages);

    useEffect(() => {
        if (selectedCategory === 'All') {
            setFilteredImages(allGalleryImages);
        } else {
            const newFilteredImages = allGalleryImages.filter(
                (image) => image.category === selectedCategory
            );
            setFilteredImages(newFilteredImages);
        }
    }, [selectedCategory]);

    const handleAddClick = (image) => {
        // Check if image is already in boardImages to avoid duplicates
        const isAlreadyAdded = boardImages.some(item => item.id === image.id);
        if (!isAlreadyAdded) {
            onAddImageToBoard(image);
            // alert(`Image ${image.id} added to My Board!`); // Optional: remove alert for smoother UX
        } else {
            // alert(`Image ${image.id} is already in My Board!`); // Optional
        }
    };

    const isImageAdded = (imageId) => {
    // Yeh line add karein
    if (!boardImages || !Array.isArray(boardImages)) {
        return false;
    }
    return boardImages.some(item => item.id === imageId);
};

    return (
        <div className="gallery-page-container">
            <div className="container py-5">
                {/* Header Text */}
                <h1 className="gallery-main-heading text-center">Explore Interior Ideas</h1>
                <p className="gallery-sub-heading text-center mb-5">
                    Find Inspiration for every room in your home
                </p>

                {/* Filter Buttons */}
                <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
                    {['All', 'Living Room', 'Bed Room', 'Kitchen', 'Office'].map((category) => (
                        <button
                            key={category}
                            className={`gallery-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Image Grid */}
                <div className="row g-4 justify-content-center">
                    {filteredImages.map((image) => (
                        <div key={image.id} className="object-fit-cover col-lg-5 col-lg-5 col-lg-5">
                            <div className="gallery-card">
                                <img src={image.src} alt={`Interior ${image.id}`} className="img-fluid gallery-img" />
                                <button
                                    className="gallery-add-btn"
                                    onClick={() => handleAddClick(image)}
                                    disabled={isImageAdded(image.id)} // Disable if already added
                                >
                                    {isImageAdded(image.id) ? 'Added' : 'Add'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Gallery;