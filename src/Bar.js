import { Link } from "react-router-dom";

const Bar = () => {
  return (
    <nav className="bar">
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/dailyForecast">Daily Forecast</Link>
      </div>
    </nav>
  );
};

export default Bar