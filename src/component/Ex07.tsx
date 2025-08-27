import { useState } from "react";

export default function Ex07() {
  const [city, setCity] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(event.target.value);
  };
  return (
    <div>
      <div style={{ margin: "20px" }}>
        <label htmlFor="city">Thành phố: </label>
        <select id="city" value={city} onChange={handleChange}>
          <option value="">-- Chọn thành phố --</option>
          <option value="Hà Nội">Hà Nội</option>
          <option value="Hà Nam">Hà Nam</option>
          <option value="Ninh Bình">Ninh Bình</option>
          <option value="Thanh Hóa">Thanh Hóa</option>
          <option value="Nghệ An">Nghệ An</option>
        </select>
        <p>Thành phố: {city || ""}</p>
      </div>
    </div>
  );
}
