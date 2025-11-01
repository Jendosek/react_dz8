import { useParams, Link, Outlet, useNavigate } from 'react-router-dom';
import { countriesData } from '../data';
import NotFound from './NotFound'; 

function CountryProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const country = countriesData.find((c) => c.id === id);

  if (!country) {
    return <NotFound />;
  }

  const handleBack = () => {
    navigate(-1); 
  };

  return (
    <div>
      <button onClick={handleBack}>&larr; Назад до списку</button>

      <h2>Профіль: {country.name}</h2>
      <p>{country.description}</p>

      <nav>
        <Link to="info">Цікаві факти</Link> |{' '}
        <Link to="food">Національні страви</Link>
      </nav>

      <Outlet context={{ country }} />
    </div>
  );
}

export default CountryProfile;