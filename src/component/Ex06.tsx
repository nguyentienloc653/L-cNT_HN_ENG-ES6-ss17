import { useState } from "react";

export default function Ex06() {
  const [text, setText] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Nhập nội dung"
      ></textarea>
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}
