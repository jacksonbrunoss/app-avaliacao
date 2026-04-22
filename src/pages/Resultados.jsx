import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function Resultados() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const buscar = async () => {
      const query = await getDocs(collection(db, "provas_respondidas"));
      setLista(query.docs.map(doc => doc.data()));
    };
    buscar();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ borderBottom: '2px solid #333', color: '#007bff' }}>Painel do Professor - Resultados</h1>
      
      <div style={{ marginTop: '20px', overflowX: 'auto' }}>
        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: '#007bff', color: 'white' }}>
              <th style={thStyle}>Aluno</th>
              <th style={thStyle}>Turma/Ano</th>
              <th style={thStyle}>Acertos</th>
              <th style={thStyle}>Data de Envio</th>
            </tr>
          </thead>
          <tbody>
            {lista.length > 0 ? lista.map((p, i) => (
              <tr key={i} style={i % 2 === 0 ? {backgroundColor: '#f9f9f9'} : {}}>
                <td style={tdStyle}>{p.nome}</td>
                <td style={tdStyle}>{p.turma} - {p.ano}</td>
                <td style={tdStyle}><strong>{p.nota}</strong> pontos</td>
                <td style={tdStyle}>{p.data}</td>
              </tr>
            )) : (
              <tr><td colSpan="4" style={{padding: '20px', textAlign: 'center'}}>Nenhum resultado encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ESTILOS PARA A TABELA
const tableStyle = { width: '100%', borderCollapse: 'collapse', marginTop: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' };
const thStyle = { padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' };
const tdStyle = { padding: '12px', borderBottom: '1px solid #ddd' };