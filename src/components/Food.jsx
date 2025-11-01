import { useOutletContext } from 'react-router-dom';

function Food() {
  const { country } = useOutletContext();

  return (
    <div>
      <h4>Популярні страви в країні: {country.name}</h4>
      <p>{country.food}</p>
    </div>
  );
}

export default Food;