import { useState } from "react";

export default function Ex01() {
  const [name] = useState("Nguyễn văn A");
  return (
    <div>
      <h2>Họ và tên : {name}</h2>
    </div>
  );
}
