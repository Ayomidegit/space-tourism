import React from "react";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="logo-container">
          {" "}
          {/* New container for the logo */}
          <div className="logo">🌌</div>
        </div>
        <ul className="nav-links">
          <li>
            <a href="#home">00 HOME</a>
          </li>
          <li>
            <a href="#destination">01 DESTINATION</a>
          </li>
          <li>
            <a href="#crew">02 CREW</a>
          </li>
          <li>
            <a href="#technology">03 TECHNOLOGY</a>
          </li>
        </ul>
      </nav>
      <main className="hero">
        <div className="hero-text-content">
          <h1>
            <span>SO, YOU WANT TO TRAVEL TO</span>
            SPACE
          </h1>
          <p>
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>
        <button className="explore-button">EXPLORE</button>
      </main>
    </div>
  );
};

export default App;
