import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h2>Ласкаво просимо до нашого путівника!</h2>
      <p>Оберіть країну, щоб дізнатися про неї більше.</p>
      <Link to="/countries">Переглянути список країн</Link>
    </div>
  );
}

export default Home;