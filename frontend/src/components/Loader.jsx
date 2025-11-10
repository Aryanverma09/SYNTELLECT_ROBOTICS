import React from "react";
import "./loader.css"; // <-- import CSS file

const Loader = () => {
  return (
    <div class="bars-loader">
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </div>
  );
};

export default Loader;
