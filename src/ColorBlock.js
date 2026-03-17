import React, { useState, useEffect } from "react";

function ColorBlock() {
  const colors = [
    "#ff4d4d",
    "#4da6ff",
    "#4dff88",
    "#ffd24d",
    "#b84dff",
    "#ff944d",
    "#00cccc"
  ];

  const [color, setColor] = useState(colors[0]);

  const changeColor = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  useEffect(() => {
    console.log("Поточний колір:", color);
  }, [color]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      <div
        style={{
          width: "220px",
          height: "220px",
          backgroundColor: color,
          margin: "0 auto",
          marginBottom: "20px",
          borderRadius: "20px",
          transition: "all 0.6s ease", // 🔥 плавність
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
        }}
      ></div>

      <button
        onClick={changeColor}
        style={{
          padding: "12px 25px",
          fontSize: "16px",
          borderRadius: "10px",
          border: "none",
          backgroundColor: "#333",
          color: "#fff",
          cursor: "pointer",
          transition: "0.3s"
        }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = "#555")}
        onMouseLeave={(e) => (e.target.style.backgroundColor = "#333")}
      >
        Змінити колір
      </button>

    </div>
  );
}

export default ColorBlock;