import './App.css';
import Home from './components/Home';
import Countries from './components/Countries';
import CountryProfile from './components/CountryProfile';
import Info from './components/Info';
import Food from './components/Food';
import NotFound from './components/NotFound';
import { Route, Routes, Navigate } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <h1>Інформація про країни</h1>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/countries" element={<Countries />} />

        <Route path="/countries/:id" element={<CountryProfile />}>

          <Route path="info" element={<Info />} /> 
          <Route path="food" element={<Food />} />
        </Route>

        <Route path="/all-countries" element={<Navigate to="/countries" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
