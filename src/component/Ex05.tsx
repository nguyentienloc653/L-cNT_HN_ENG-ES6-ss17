import { useState } from "react";

export default function Ex05() {
  const [title, setTitle] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={title}
        onChange={handleChange}
      />
      <h5>{title}</h5>
    </div>
  );
}
