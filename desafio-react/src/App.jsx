import { useState } from 'react';
import '../src/App.css';
import img1 from './assets/img/Mine.jpg'
import img2 from './assets/img/KoF.jpg'
import img3 from './assets/img/LoL.jpg'
import AccordionItem from './components/AccordionItem';

function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState('games');

  return (
    <div className="app-container">


      <header className="header">
        <button className="menu-btn" onClick={() => setMenuAberto(!menuAberto)}>
          ☰ Menu
        </button>
        {menuAberto && (
          <nav className="menu-dropdown">
            <a href="#"> ⌂ Início</a>
            <a href="#"> ඞ Jogos</a>
            <a href="#">⌨ Programação</a>
            <a href="#"> ☏ Contato</a>
          </nav>
        )}
      </header>

      <main className="content">
        <h1>GeekHub Days Panel</h1>

        <section className="tabs-container">
          <div className="tabs-header">
            <button className={abaAtiva === 'games' ? 'active' : ''} onClick={() => setAbaAtiva('games')}>Games</button>
            <button className={abaAtiva === 'tech' ? 'active' : ''} onClick={() => setAbaAtiva('tech')}>Tecnologia</button>
            <button className={abaAtiva === 'prog' ? 'active' : ''} onClick={() => setAbaAtiva('prog')}>Programação</button>
          </div>

          <div className="tab-body">
{abaAtiva === 'games' && (
    <div className="games-content">
      <h3>🎮 Jogos Favoritos</h3>
      <div className="games-images">
        <img src={img1} alt="Fortnite" />
        <img src={img2} alt="Valorant" />
        <img src={img3} alt="League of Legends" />
      </div>
      <p>Minecraft, King of Fighters e League of Legends.</p>
    </div>
  )}            
  {abaAtiva === 'tech' && (
    <div className="tech-content">
      <h3>💻Curiosidades sobre Tecnologia</h3>
         <li>O primeiro computador do mundo ocupava uma sala inteira e pesava 30 toneladas!</li>
        <li>O primeiro site do mundo ainda existe: Criado por Tim Berners-Lee em 1991.</li>
    </div>
  )}

            {abaAtiva === 'prog' && (
    <div className="prog-content">
      <h3>🌐 Linguagens de Programação</h3>
         <p>São conjuntos de regras formais e instruções usadas para criar softwares, aplicativos e controlar dispositivos</p>
        <li>JavaScript - front-end e back-end com Node.js.</li>
        <li>Python - inteligência artificial e scripts automáticos pela sintaxe simples.</li>
       <li>C/C++ - Focada em alto desempenho, sistemas embarcados e desenvolvimento de jogos complexos.</li>
    </div>
  )}
          </div>
        </section>

        <section className="faq-section">
          <h2> Perguntas Frequentes</h2>
          <AccordionItem 
            pergunta="O que é React?" 
            resposta="Uma biblioteca JavaScript para criar interfaces de usuário modernas." 
          />
          <AccordionItem 
            pergunta="Para que serve o useState?" 
            resposta="É um Hook que permite criar variáveis de estado (memória) no componente." 
          />
          <AccordionItem 
            pergunta="O que são eventos?" 
            resposta="Ações como onClick que permitem interagir com a interface." 
          />
        </section>
      </main>
    </div>
  );
}

export default App;