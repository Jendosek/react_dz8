import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div>
      <h2>Помилка 404 - Сторінку не знайдено!</h2>
      <p>На жаль, сторінка, яку ви шукаєте, не існує.</p>
      <Link to="/">Повернутися на Головну</Link>
    </div>
  );
}

export default NotFound;