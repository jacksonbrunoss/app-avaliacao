import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import  Seduc  from '../assets/seductec_seducnew.png'

// 1. DEFINA O GABARITO AQUI
const GABARITO = {
  q1: 'C) Brasília',
  q2: 'B) 10',
  q3: 'C) Júpiter' // Exemplo de mais uma questão
};
const BANCO_DE_QUESTOES = [
  // NÍVEL FÁCIL
  { 
    id: 'q1', 
    p: "Qual foi a causa principal do incidente com o acelerador de partículas Therac-25, conforme relatado no documento?", 
    op: ['A) Erro de hardware nos componentes eletrônicos.', 'B) Falhas não detectadas no software de controle.', 'C) Uso inadequado por parte dos médicos.', 'D) Falta de energia elétrica durante o procedimento.', 'E) Erro de conversão de dados no sistema de navegação.'], 
    resp: 'B) Falhas não detectadas no software de controle.' 
  },
  { 
    id: 'q2', 
    p: "No contexto de qualidade de software, como é definida a 'Funcionalidade'?", 
    op: ['A) Capacidade de operar sem falhas críticas.', 'B) Eficiência em executar tarefas velozes.', 'C) Garantia de que o sistema executa exatamente as tarefas e requisitos especificados.', 'D) Facilidade de manutenção do código-fonte.', 'E) Estabilidade contínua do ambiente.'], 
    resp: 'C) Garantia de que o sistema executa exatamente as tarefas e requisitos especificados.' 
  },
  { 
    id: 'q3', 
    p: "Qual é a pergunta-chave que define o processo de 'Verificação'?", 
    op: ['A) Estamos construindo o software certo?', 'B) O produto final resolve o problema do usuário?', 'C) O software entrega o valor esperado?', 'D) Estamos construindo o código da maneira certa?', 'E) O cliente está satisfeito?'], 
    resp: 'D) Estamos construindo o código da maneira certa?' 
  },
  { 
    id: 'q4', 
    p: "O teste que foca na menor parte testável de um sistema (como funções isoladas) é chamado de:", 
    op: ['A) Teste de Sistema.', 'B) Teste de Integração.', 'C) Teste de Aceitação.', 'D) Teste de Regressão.', 'E) Teste Unitário.'], 
    resp: 'E) Teste Unitário.' 
  },
  { 
    id: 'q5', 
    p: "A abordagem de teste que não exige conhecimento ou acesso ao código interno do sistema é conhecida como:", 
    op: ['A) Caixa Branca.', 'B) Caixa Cinza.', 'C) Caixa Preta.', 'D) Teste de Mutação.', 'E) Teste Estrutural.'], 
    resp: 'C) Caixa Preta.' 
  },
  { 
    id: 'q6', 
    p: "Qual dimensão da qualidade foca na otimização e escalabilidade do uso de recursos?", 
    op: ['A) Confiabilidade.', 'B) Performance.', 'C) Segurança.', 'D) Validação.', 'E) Interoperabilidade.'], 
    resp: 'B) Performance.' 
  },
  { 
    id: 'q7', 
    p: "O incidente do foguete Ariane 5 teve como consequência fatal:", 
    op: ['A) Doses letais de radiação.', 'B) Perda de vidas em um hospital.', 'C) Explosão do foguete e perdas financeiras catastróficas.', 'D) Falha crítica no sistema de freios.', 'E) Vazamento de dados confidenciais.'], 
    resp: 'C) Explosão do foguete e perdas financeiras catastróficas.' 
  },
  { 
    id: 'q8', 
    p: "O objetivo principal do Teste de Integração é:", 
    op: ['A) Garantir que cada bloco funcione sozinho.', 'B) Avaliar o comportamento do software de ponta a ponta.', 'C) Verificar se os blocos isolados se comunicam harmoniosamente.', 'D) Testar a interface gráfica.', 'E) Simular ataques externos.'], 
    resp: 'C) Verificar se os blocos isolados se comunicam harmoniosamente.' 
  },
  { 
    id: 'q9', 
    p: "'Estamos construindo o software certo?' é a pergunta que guia qual processo?", 
    op: ['A) Verificação.', 'B) Performance.', 'C) Validação.', 'D) Documentação.', 'E) Codificação.'], 
    resp: 'C) Validação.' 
  },
  { 
    id: 'q10', 
    p: "Na pirâmide de testes apresentada (Blueprint), o 'Level 3' refere-se aos:", 
    op: ['A) Testes Unitários.', 'B) Testes de Integração.', 'C) Testes de Sistema.', 'D) Testes de Mutação.', 'E) Testes de Stress.'], 
    resp: 'C) Testes de Sistema.' 
  },

  // NÍVEL MÉDIO
  { 
    id: 'q11', 
    p: "A técnica de 'Classes de Equivalência' no teste Caixa Preta serve para:", 
    op: ['A) Testar todas as 100 idades possíveis.', 'B) Agrupar dados que produzem resultados semelhantes para economizar tempo.', 'C) Verificar cada linha de código.', 'D) Identificar erros apenas nos extremos.', 'E) Testar a segurança do banco de dados.'], 
    resp: 'B) Agrupar dados que produzem resultados semelhantes para economizar tempo.' 
  },
  { 
    id: 'q12', 
    p: "O que mede a métrica de 'Cobertura de Código' (Code Coverage)?", 
    op: ['A) Abrangência frente aos requisitos.', 'B) Número de bugs por linha.', 'C) Porcentagem do código executada pelos testes.', 'D) Satisfação do usuário final.', 'E) Módulos integrados com sucesso.'], 
    resp: 'C) Porcentagem do código executada pelos testes.' 
  },
  { 
    id: 'q13', 
    p: "Qual é a principal armadilha da métrica de Cobertura de Código mencionada?", 
    op: ['A) É difícil de calcular.', 'B) Exige ferramentas caras.', 'C) Um código 100% executado pode não cobrir cenários críticos de negócio.', 'D) Só funciona para testes de unidade.', 'E) Desestimula código limpo.'], 
    resp: 'C) Um código 100% executado pode não cobrir cenários críticos de negócio.' 
  },
  { 
    id: 'q14', 
    p: "No Teste Caixa Branca, a técnica que verifica se cada condição lógica foi explorada é a:", 
    op: ['A) Cobertura de Instrução.', 'B) Cobertura de Decisão.', 'C) Teste de Limite.', 'D) Casos de Uso.', 'E) Teste de Penetração.'], 
    resp: 'B) Cobertura de Decisão.' 
  },
  { 
    id: 'q15', 
    p: "A abordagem de Teste Caixa Cinza é descrita como:", 
    op: ['A) Teste estrutural total.', 'B) Teste funcional de interface.', 'C) Teste híbrido com conhecimento parcial da estrutura.', 'D) Simulação de hardware.', 'E) Revisão manual de documentos.'], 
    resp: 'C) Teste híbrido com conhecimento parcial da estrutura.' 
  },
  { 
    id: 'q16', 
    p: "Sobre o 'Teste de Limite', é correto afirmar que:", 
    op: ['A) Ele ignora os valores extremos.', 'B) Ataca os extremos exatos entre o aceito e o rejeitado.', 'C) É exclusivo de Caixa Branca.', 'D) Garante que o código não tem áreas mortas.', 'E) Testa carga máxima de usuários.'], 
    resp: 'B) Ataca os extremos exatos entre o aceito e o rejeitado.' 
  },
  { 
    id: 'q17', 
    p: "O que caracteriza os 'Casos de Uso' dentro dos testes?", 
    op: ['A) Testam funções matemáticas.', 'B) Verificam a sintaxe do código.', 'C) Simulam tarefas reais de ponta a ponta.', 'D) Métricas de contagem de devs.', 'E) Definem cores e layout.'], 
    resp: 'C) Simulam tarefas reais de ponta a ponta.' 
  },
  { 
    id: 'q18', 
    p: "'Priorização Baseada em Risco' significa que:", 
    op: ['A) Todos os módulos têm mesma intensidade de teste.', 'B) Teste deve ser feito apenas no final.', 'C) Testes focam primeiro em áreas críticas e vulneráveis.', 'D) Riscos financeiros são ignorados.', 'E) O QA assume o risco de não testar.'], 
    resp: 'C) Testes focam primeiro em áreas críticas e vulneráveis.' 
  },
  { 
    id: 'q19', 
    p: "A Cobertura de Teste (Test Coverage), em contraste com a de Código, foca em:", 
    op: ['A) Linhas de código executadas.', 'B) Comentários no código.', 'C) Eficácia dos casos de teste frente aos requisitos.', 'D) Velocidade dos scripts.', 'E) Memória RAM consumida.'], 
    resp: 'C) Eficácia dos casos de teste frente aos requisitos.' 
  },
  { 
    id: 'q20', 
    p: "No teste Caixa Branca, a técnica de 'Caminho' (Path) é considerada:", 
    op: ['A) A menos eficiente.', 'B) A mais exaustiva, testando todas as sequências possíveis.', 'C) Técnica sem programação.', 'D) Focada em interfaces externas.', 'E) Simulação de ataques.'], 
    resp: 'B) A mais exaustiva, testando todas as sequências possíveis.' 
  },

  // NÍVEL DIFÍCIL
  { 
    id: 'q21', 
    p: "Como funciona o 'Teste de Mutação'?", 
    op: ['A) Teste em múltiplos SOs.', 'B) O engenheiro altera pequenas partes do código para testar a eficácia dos testes.', 'C) O software se adapta ao usuário.', 'D) Técnica de Caixa Preta para limites.', 'E) Conversão automática de dados.'], 
    resp: 'B) O engenheiro altera pequenas partes do código para testar a eficácia dos testes.' 
  },
  { 
    id: 'q22', 
    p: "Qual o objetivo principal de criar 'mutantes' no código-fonte?", 
    op: ['A) Melhorar performance.', 'B) Corrigir bugs automáticos.', 'C) Testar os próprios testes (ver se eles falham diante do erro).', 'D) Facilitar leitura do código.', 'E) Simular evolução do software.'], 
    resp: 'C) Testar os próprios testes (ver se eles falham diante do erro).' 
  },
  { 
    id: 'q23', 
    p: "O Teste de Penetração, dentro do espectro da Caixa Cinza, visa:", 
    op: ['A) Verificar padrões de estilo.', 'B) Usar conhecimento parcial para explorar vulnerabilidades arquiteturais.', 'C) Testar botões da tela.', 'D) Medir tempo de resposta do BD.', 'E) Traduzir requisitos em código.'], 
    resp: 'B) Usar conhecimento parcial para explorar vulnerabilidades arquiteturais.' 
  },
  { 
    id: 'q24', 
    p: "Por que o documento se refere ao Teste de Mutação como uma 'Vacina Cibernética'?", 
    op: ['A) Remove vírus do PC.', 'B) Fortalece o código ao garantir testes mais rigorosos.', 'C) É um antivírus integrado.', 'D) Impede dados inválidos.', 'E) Instala patches de segurança.'], 
    resp: 'B) Fortalece o código ao garantir testes mais rigorosos.' 
  },
  { 
    id: 'q25', 
    p: "Na 'Matriz de Abordagens', quais técnicas são chaves para a Caixa Branca?", 
    op: ['A) Equivalência e Limites.', 'B) Mutação e Penetração.', 'C) Cobertura de Instrução, Decisão e Caminho.', 'D) Teste A/B.', 'E) Revisão de Contrato.'], 
    resp: 'C) Cobertura de Instrução, Decisão e Caminho.' 
  },
  { 
    id: 'q26', 
    p: "Considere um sistema que aceita idades de 1 a 100. Aplicando 'Teste de Limite', quais valores seriam testados?", 
    op: ['A) 25, 50, 75.', 'B) 0, 1, 99, 100.', 'C) Somente 1 e 100.', 'D) 1, 50, 100.', 'E) Valores aleatórios.'], 
    resp: 'B) 0, 1, 99, 100.' 
  },
  { 
    id: 'q27', 
    p: "Se um teste tem 100% de Cobertura de Instrução, mas falha em um 'else' não testado, o que faltou?", 
    op: ['A) Cobertura de Instrução.', 'B) Cobertura de Decisão.', 'C) Teste de Mutação.', 'D) Teste de Penetração.', 'E) Teste Unitário.'], 
    resp: 'B) Cobertura de Decisão.' 
  },
  { 
    id: 'q28', 
    p: "O erro do Ariane 5 (conversão de dados) reforça a necessidade de qual nível de teste?", 
    op: ['A) Unitário.', 'B) Integração.', 'C) UI.', 'D) Estresse.', 'E) Documentação.'], 
    resp: 'B) Integração.' 
  },
  { 
    id: 'q29', 
    p: "No 'Escudo de Qualidade', como a Confiabilidade se diferencia da Funcionalidade?", 
    op: ['A) Focam na mesma coisa.', 'B) Funcionalidade foca em regras; Confiabilidade em operar sem falhas sob estresse.', 'C) Confiabilidade é medida pelo usuário.', 'D) Funcionalidade foca em segurança.', 'E) Uma é código, a outra é design.'], 
    resp: 'B) Funcionalidade foca em regras; Confiabilidade em operar sem falhas sob estresse.' 
  },
  { 
    id: 'q30', 
    p: "Na 'Bússola Dupla', a Revisão Técnica e o Design são focos de qual processo?", 
    op: ['A) Validação.', 'B) Verificação.', 'C) Performance.', 'D) Teste de Fumaça.', 'E) Deploy Contínuo.'], 
    resp: 'B) Verificação.' 
  }
];

export default function Prova() {
  const [bloqueado, setBloqueado] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [senha, setSenha] = useState("");
  const [aluno, setAluno] = useState({ nome: '', turma: '', ano: '' });
  const [respostas, setRespostas] = useState({});
  const [questoesSorteadas, setQuestoesSorteadas] = useState([]);

  const SENHA_MESTRE = "jbssmrm25"; 

  const LISTA_ALUNOS = [
    "ALEX PEREIRA DE ALMEIDA", 
    "CELINE ARAUJO DA SILVA", 
    "DAVID RIQUELME DE MELO SILVA", 
    "EDUARDO FEITOSA RODRIGUES",
    "ELOA MACEDO DA COSTA",
    "EMANUELY GLÍCIA VILARINHO NUNES",
    "GUSTAVO DE SOUSA SILVA",
    "HENRIQUE SIQUEIRA DE SOUSA BARBOSA",
    "HIAN JEFERSON SOARES SILVA",
    "INACIO GABRIEL LIMA DOS SANTOS",
    "JASMINE LAIS GONCALVES SILVA",
    "KEVILLY VITORIA SOUSA SILVA",
    "KLEYDSON DA SILVA VELOSO",
    "LÍVIA HORRANNA MIRANDA ALMEIDA",
    "LUCIELE ALVES CABRAL",
    "LUIZ FELIPE LOPES DE SOUSA VILARINHO",
    "MARIA CLARA VILARINHO DE SOUSA",
    "MARTA GALVÃO RODRIGUES VILARINHO",
    "OTAVIO ALVES RODRIGUES DA SILVA",
    "RAYLLON DA SILVA SANTOS",
    "RIKELMY OLIVEIRA SOUSA",
    "SAMUEL DA SILVA PACHECO",
    "VINICIUS DA SILVA BARROS",
    "VIVIAN MARIA MOURA RODRIGUES",
    "VIVIAN NAYLLA RODRIGUES CARVALHO",
    "WAYLON EMANUEL LOPES DE SOUZA"
    ]; 
  const LISTA_TURMAS = ["DESENVOLVIMENTO DE SISTEMAS"];
  const LISTA_ANOS = ["3°"];

    useEffect(() => {
    // Função para embaralhar e pegar 10
    const sorteadas = [...BANCO_DE_QUESTOES]
      .sort(() => Math.random() - 0.5) // Embaralha a ordem
      .slice(0, 10);                   // Pega apenas as 10 primeiras
    
    setQuestoesSorteadas(sorteadas);
  }, []);

  // Lógica de bloqueio ao sair da aba
  useEffect(() => {
    const handleBlur = () => { if (!enviado) setBloqueado(true); };
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, [enviado]);

  const enviar = async (e) => {
    e.preventDefault();
    let nota = 0;
    
    questoesSorteadas.forEach(q => {
      if (respostas[q.id] === q.resp) nota++;
    });

    try {
      await addDoc(collection(db, "provas_respondidas"), {
        ...aluno,
        respostas,
        nota,
        data: new Date().toLocaleString()
      });
      setEnviado(true);
    } catch (error) {
      alert("Erro ao enviar: " + error.message);
    }
  };

  // --- TELAS DE ESTADO (BLOQUEIO E SUCESSO) ---
  if (bloqueado) return (
    <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
      <h1>⚠️ PROVA BLOQUEADA</h1>
      <p>Você saiu da página. Peça ao professor para inserir a senha:</p>
      <input type="password" onChange={e => setSenha(e.target.value)} />
      <button onClick={() => senha === SENHA_MESTRE && setBloqueado(false)}>Desbloquear</button>
    </div>
  );

  if (enviado) return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>✅ Prova enviada com sucesso!</h1>
      <p>Pode fechar esta aba agora.</p>
    </div>
  );

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', fontFamily: 'sans-serif' }}>
        <img style={{maxWidth: '100%'}} src={Seduc} />
      <h3 style={{ borderBottom: '2px solid #333', textAlign: 'center'}}>AVALIAÇÃO DA DISCIPLINA DE TESTE DE SISTEMAS E SEGURANÇA DE DADOS</h3>
      
      <form onSubmit={enviar}>
        {/* IDENTIFICAÇÃO */}
        <section style={sectionStyle}>
        <h3>Identificação do Aluno</h3>
        
        <label>Selecione seu Nome:</label>
        <select style={inputStyle} required onChange={e => setAluno({...aluno, nome: e.target.value})}>
            <option value="">Selecione...</option>
            {LISTA_ALUNOS.map(nome => <option key={nome} value={nome}>{nome}</option>)}
        </select>

        <label>Turma:</label>
        <select style={inputStyle} required onChange={e => setAluno({...aluno, turma: e.target.value})}>
            <option value="">Selecione...</option>
            {LISTA_TURMAS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>

        <label>Ano:</label>
        <select style={inputStyle} required onChange={e => setAluno({...aluno, ano: e.target.value})}>
            <option value="">Selecione...</option>
            {LISTA_ANOS.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        </section>
        <section style={{ textAlign: 'justify', lineHeight: '1.5'}}>
            <p>A história da computação é marcada por lembretes drásticos de que o software não é apenas lógica, mas uma responsabilidade ética e financeira de alta magnitude. Casos históricos como o do acelerador de partículas Therac-25, que administrou doses letais de radiação em pacientes devido a falhas não detetadas no software de controle, e o desastre do foguete Ariane 5, que explodiu pouco após a descolagem por um erro de conversão de dados, demonstram que o teste de software não é uma etapa opcional, mas a fundação crítica de qualquer engenharia de sistemas. Para construir um software resiliente, a arquitetura de teste baseia-se em dois pilares fundamentais: a Verificação e a Validação. A Verificação foca-se no processo técnico e no design, respondendo à pergunta se estamos a construir o código da maneira certa e de acordo com as especificações. Já a Validação foca-se no valor de negócio e na necessidade final, garantindo que o software construído é, de facto, o produto certo para resolver o problema do utilizador. No centro desta estratégia está o Escudo da Qualidade, que prioriza a Funcionalidade, garantindo que o sistema executa as tarefas esperadas; a Confiabilidade, assegurando a estabilidade sob condições adversas; e a Performance, que cuida da eficiência e escalabilidade dos recursos.</p>

            <p>Para organizar estas verificações de forma eficiente, utiliza-se um Blueprint de Engenharia QA que divide os testes em níveis progressivos. O Nível 1 foca-se nos Testes Unitários, validando as menores partes do código, como funções ou métodos isolados. O Nível 2 abrange os Testes de Integração, cruciais para evitar erros de comunicação entre módulos distintos, como o que ocorreu no caso do Ariane 5. Por fim, o Nível 3 foca-se nos Testes de Sistema, que avaliam o comportamento da aplicação de ponta a ponta. Estas validações podem ser feitas através de diferentes abordagens, conhecidas como "Caixas". Na Caixa Preta, o testador ignora o código interno e foca-se nos requisitos, utilizando técnicas como as Classes de Equivalência para agrupar dados semelhantes e o Teste de Limite para focar nas fronteiras críticas de erro. Na Caixa Branca, o foco é a estrutura interna, medindo-se a Cobertura de Código para garantir que todos os caminhos lógicos e decisões foram exercitados. Existe ainda a Caixa Cinza, uma abordagem híbrida que utiliza conhecimento parcial da arquitetura para identificar vulnerabilidades, sendo essencial em Testes de Penetração e segurança.</p>

            <p>Na vanguarda da qualidade surge o Teste de Mutação, frequentemente descrito como uma "Vacina Cibernética". Esta técnica de análise dinâmica avançada serve para testar a eficácia dos próprios testes: o engenheiro introduz pequenas alterações propositadas no código-fonte, chamadas de mutantes, e verifica se o conjunto de testes atual é capaz de detetar e "matar" essas falhas. Se um mutante sobrevive, significa que a suite de testes é insuficiente. Em suma, uma arquitetura de teste sólida não se limita a encontrar bugs, mas estabelece uma estratégia rigorosa que equilibra a prevenção, a deteção precoce e a automação, garantindo que o software entregue seja seguro, funcional e confiável em qualquer cenário de uso.</p>
        </section>
        {questoesSorteadas.map((q, index) => (
        <Questao 
            key={q.id}
            numero={index + 1}
            pergunta={q.p}
            opcoes={q.op}
            onChange={(val) => setRespostas(prev => ({...prev, [q.id]: val}))}
        />
        ))}

        <button type="submit" style={btnSubmitStyle}>Finalizar e Enviar Prova</button>
      </form>
    </div>
  );
}

// Componente auxiliar para as questões
function Questao({ numero, pergunta, opcoes, onChange }) {
  return (
    <div style={{ marginBottom: '25px', padding: '10px', borderLeft: '4px solid #007bff' }}>
      <p><strong>Questão {numero}:</strong> {pergunta}</p>
      {opcoes.map(op => (
        <label key={op} style={{ display: 'block', margin: '8px 0', cursor: 'pointer' }}>
          <input type="radio" name={`q${numero}`} value={op} required onChange={e => onChange(e.target.value)} /> {op}
        </label>
      ))}
    </div>
  );
}

// Estilos básicos
// Atualize seus objetos de estilo no final do Prova.jsx
const sectionStyle = { 
  backgroundColor: '#f4f4f4', 
  padding: '20px', 
  borderRadius: '8px', 
  marginBottom: '30px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
};

const inputStyle = { 
  display: 'block', 
  width: '100%', 
  marginBottom: '15px', 
  padding: '12px', 
  borderRadius: '5px', 
  border: '1px solid #ccc',
  fontSize: '16px',
  backgroundColor: 'white',
  cursor: 'pointer'
};

const labelStyle = {
  display: 'block',
  marginBottom: '5px',
  fontWeight: 'bold',
  color: '#555',
  fontSize: '14px'
};
const btnSubmitStyle = { backgroundColor: '#28a745', color: 'white', padding: '15px 30px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', width: '100%' };