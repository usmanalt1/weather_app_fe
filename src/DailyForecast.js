import Dropdown from 'react-dropdown';
import 'react-dropdown/style.css';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import React, { useState } from "react";


const DailyForecast = () => {
  const [dropDownOption, setDropDown] = useState("hourly");
  const [date, setDate] = useState(new Date());

  const options = [
    "hourly", "daily"
  ];
  const defaultOption = "hourly"

  const handleSelect = (option) => {
    setDropDown(option);
  };

  const handleDate = (date) => {
    setDate(date);
  };


  return (
    <div>
      <div className="daily-container">
        <input
            className="daily-search-bar"
            type="text"
            required>
        </input>
        <div className="daily-drop-down">
          <Dropdown options={options} onChange={handleSelect} value={defaultOption} placeholder="Select an option" />
        </div>
        <DatePicker className="daily-date-picker" selected={date} onChange={handleDate} />
        <button className="daily-search-button" onClick={""}>Search</button>
      </div>
    </div>
  );
};

export default DailyForecast;