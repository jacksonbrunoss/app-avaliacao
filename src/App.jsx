import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Prova from './pages/Prova';
import Resultados from './pages/Resultados';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Prova />} />
        <Route path="/resultados-secretos-professor" element={<Resultados />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;