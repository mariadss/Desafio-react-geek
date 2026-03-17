import { useState } from 'react';

function AccordionItem({ pergunta, resposta }) {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setAberto(!aberto)}>
        {pergunta}
        <span>{aberto ? '▲' : '▼'}</span>
      </button>
      {aberto && <div className="faq-answer">{resposta}</div>}
    </div>
  );
}

export default AccordionItem;