import { useState } from "react";
import Clock from "./clock";

function App() {
  const [color, setColor] = useState("white");
  return (
    <div>
      <select
        name="color"
        id="color"
        className="color-opt-container"
        onChange={(event) => setColor(event.target.value)}
      >
        <option value="red">Red</option>
        <option value="darkred">Darkred</option>
        <option value="green">Green</option>
        <option value="hotpink">Hotpink</option>
        <option value="crimson">Crimson</option>
        <option value="cadetblue">Cadetblue</option>
        <option value="darkorange">Darkorange</option>
        <option value="gold">Gold</option>
        <option value="chartreuse">Chartreuse</option>
      </select>
      <Clock color={color} />
    </div>
  );
}
export default App;
