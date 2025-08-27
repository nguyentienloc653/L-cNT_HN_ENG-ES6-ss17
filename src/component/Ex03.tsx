import { useState } from "react";

export default function Ex03() {
  const [color, setColor] = useState("black");

  const handleChangeColor = () => {
    setColor(color === "black" ? "red" : "black");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <p style={{ color: color }}>Tiêu đề văn bản</p>
      <button onClick={handleChangeColor}>Thay đổi màu</button>
    </div>
  );
}
