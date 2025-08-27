import { useState } from "react";

export default function Ex08() {
  const [hob, setHob] = useState<string[]>([]);

  const options = ["Đi chơi", "Code", "Bơi lội", "nhảy dây"];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (event.target.checked) {
      setHob([...hob, value]);
    } else {
      setHob(hob.filter((hobby) => hobby !== value));
    }
  };

  return (
    <div>
      <div style={{ margin: "15px" }}>
        <p>Sở thích: {JSON.stringify(hob)}</p>

        {options.map((item, index) => (
          <div key={index}>
            <input
              type="checkbox"
              value={item}
              checked={hob.includes(item)}
              onChange={handleChange}
            />
            <label>{item}</label>
          </div>
        ))}
      </div>
    </div>
  );
}
