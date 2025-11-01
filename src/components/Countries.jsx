import { Link } from 'react-router-dom';
import { countriesData } from '../data'; 

function Countries() {
  return (
    <div>
      <h3>Список країн</h3>
      <ul>
        {countriesData.map((country) => (
          <li key={country.id}>
            <Link to={`/countries/${country.id}`}>
              {country.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Countries;