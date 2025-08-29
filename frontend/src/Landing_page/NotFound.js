import React from "react";
import "./Notfound.css";

export default function NotFound() {
  return (
    <section className="notfound-page">
      <div className="container text-center">
        <h1>404</h1>
        <img
          src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
          alt="Caveman pulling wire"
          className="notfound-img"
        />
        <h2>Look like you're lost</h2>
        <p>The page you are looking for is not available!</p>
        <a href="/" className="btn-home">Go to Home</a>
      </div>
    </section>
  );
}
