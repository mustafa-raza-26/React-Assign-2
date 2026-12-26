
import React, { useState } from "react";
import School from '../assets/school.jpg'
import Collage from '../assets/collage.webp'
import SMIT from '../assets/smit.jpg'

function App() {
  const [image, setImage] = useState("");

  function showSmit() {
    setImage(SMIT);
  }

  function showSchool() {
    setImage(School);
  }

  function showCollage() {
    setImage(Collage);
  }

  return (
    <div>
      <h1>Select Your Place</h1>

      <button onClick={showSmit}>Smit Center</button>

      <button onClick={showSchool}>School</button>

      <button onClick={showCollage}>Collage</button>

      <br /><br />

      {image !== "" && (
        <img src={image} width="300" alt="Selected place" />
      )}
    </div>
  );
}

export default App;