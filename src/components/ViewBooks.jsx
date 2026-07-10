import React, { useState } from "react";
import NavigationBar from "./NavigationBar";

const ViewBooks = () => {
  const [data] = useState([
    { title: "The Alchemist", author: "Paulo Coelho", Price: 399, avatar: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg" },
    { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", Price: 499, avatar: "https://covers.openlibrary.org/b/isbn/9781612681139-L.jpg" },
    { title: "Atomic Habits", author: "James Clear", Price: 250, avatar: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg" },
    { title: "It Ends With Us", author: "Colleen Hoover", Price: 300, avatar: "https://covers.openlibrary.org/b/isbn/9781501110368-L.jpg" },
    { title: "Daivathinte Charanmar", author: "Joseph Annamkutty Jose", Price: 360, avatar: "https://m.media-amazon.com/images/I/71sj6U0Q0nL._SL1500_.jpg" },
    { title: "Harry Potter and the Philosopher's Stone", author: "J. K. Rowling", Price: 400, avatar: "https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg" },
    { title: "The Psychology of Money", author: "Morgan Housel", Price: 500, avatar: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg" },
    { title: "It's Never Too Late", author: "Dallas Clayton", Price: 450, avatar: "https://m.media-amazon.com/images/I/71G5D7wWnXL._SL1500_.jpg" }
  ]);

  return (
    <div>
      <NavigationBar />

      <div className="container mt-4">
        <div className="row g-4">
          {data.map((value, index) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              key={index}
            >
              <div className="card h-100 shadow">
                <img
                  src={value.avatar}
                  className="card-img-top"
                  alt={value.title}
                  style={{ height: "300px", objectFit: "cover" }}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{value.title}</h5>

                  <p className="card-text">
                    <strong>Author:</strong> {value.author}
                  </p>

                  <p className="card-text">
                    <strong>Price:</strong> ₹{value.Price}
                  </p>

                  <button className="btn btn-success mt-auto w-100">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewBooks;