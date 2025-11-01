import { useOutletContext } from 'react-router-dom';

function Info() {
  const { country } = useOutletContext();

  return (
    <div>
      <h4>Цікаві факти про країну: {country.name}</h4>
      <p>{country.facts}</p>
    </div>
  );
}

export default Info;