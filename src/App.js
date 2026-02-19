import './App.css';
import Home from './Home.js'
import Bar from './Bar.js'
import DailyForecast from './DailyForecast.js'
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Switch} from 'react-router-dom';
import { AbortedDeferredError } from 'react-router';

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Weather Lite</h1>
        <Bar />
        <div className="Content">
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/dailyForecast" element={<DailyForecast />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
