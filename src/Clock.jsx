import { useEffect, useState } from "react";
import "./App.css";
function Clock({ color }) {
  const [time, setTime] = useState();
  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }, []);
  return (
    <div className="clock-container">
      <h1 className="title">Digital Clock</h1>
      <h1 className="clock" style={{ color: color }}>
        {time}
      </h1>
    </div>
  );
}
export default Clock;
