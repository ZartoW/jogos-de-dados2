"use client";
import { useState } from "react";
import Dado from "./Dado";

export default function JogoDados() {
  const [rodada, setRodada] = useState(1);
  const [jogadorAtual, setJogadorAtual] = useState(1);

  const [dadosJ1, setDadosJ1] = useState([1, 1]);
  const [dadosJ2, setDadosJ2] = useState([1, 1]);

  const [resultadoRodada, setResultadoRodada] = useState("");
  const [placar, setPlacar] = useState({ j1: 0, j2: 0 });

  const [fimJogo, setFimJogo] = useState(false);

  function rolarDado() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function jogar() {
    const d1 = rolarDado();
    const d2 = rolarDado();

    if (jogadorAtual === 1) {
      setDadosJ1([d1, d2]);
      setJogadorAtual(2);
    } else {
      setDadosJ2([d1, d2]);

      const soma1 = dadosJ1[0] + dadosJ1[1];
      const soma2 = d1 + d2;

      let resultado = "";

      if (soma1 > soma2) {
        resultado = "Jogador 1 venceu!";
        setPlacar((p) => ({ ...p, j1: p.j1 + 1 }));
      } else if (soma2 > soma1) {
        resultado = "Jogador 2 venceu!";
        setPlacar((p) => ({ ...p, j2: p.j2 + 1 }));
      } else {
        resultado = "Empate!";
      }

      setResultadoRodada(resultado);

      if (rodada === 5) {
        setFimJogo(true);
      } else {
        setRodada(rodada + 1);
        setJogadorAtual(1);
      }
    }
  }

  function reiniciar() {
    setRodada(1);
    setJogadorAtual(1);
    setDadosJ1([1, 1]);
    setDadosJ2([1, 1]);
    setResultadoRodada("");
    setPlacar({ j1: 0, j2: 0 });
    setFimJogo(false);
  }

  function resultadoFinal() {
    if (placar.j1 > placar.j2) return "Jogador 1 venceu o jogo!";
    if (placar.j2 > placar.j1) return "Jogador 2 venceu o jogo!";
    return "Empate geral!";
  }

  return (
    <div className="container">
      <h1 className="titulo">🎲 Jogo de Dados</h1>
      <h2 className="rodada">Rodada: {rodada}</h2>

      <div className="jogadores">
        <div className="jogador">
          <h3>Jogador 1</h3>
          <div className="dados">
            <Dado valor={dadosJ1[0]} />
            <Dado valor={dadosJ1[1]} />
          </div>
        </div>

        <div className="jogador">
          <h3>Jogador 2</h3>
          <div className="dados">
            <Dado valor={dadosJ2[0]} />
            <Dado valor={dadosJ2[1]} />
          </div>
        </div>
      </div>

      {!fimJogo && (
        <button className="botao" onClick={jogar}>
          Jogar (Jogador {jogadorAtual})
        </button>
      )}

      <div className="resultado">{resultadoRodada}</div>

      {fimJogo && (
        <>
          <div className="final">{resultadoFinal()}</div>
          <button className="botao" onClick={reiniciar}>
            Jogar Novamente
          </button>
        </>
      )}

      <style jsx>{`
        .container {
          text-align: center;
          font-family: Arial, sans-serif;
          padding: 20px;
        }

        .titulo {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }

        .rodada {
          font-size: 1.5rem;
          margin-bottom: 20px;
        }

        .jogadores {
          display: flex;
          justify-content: center;
          gap: 50px;
          margin-bottom: 20px;
        }

        .jogador {
          background: #f4f4f4;
          padding: 20px;
          border-radius: 10px;
          width: 200px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        .dados {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 10px;
        }

        .botao {
          background-color: #0070f3;
          color: white;
          border: none;
          padding: 12px 20px;
          font-size: 16px;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 15px;
          transition: 0.3s;
        }

        .botao:hover {
          background-color: #0051a3;
        }

        .resultado {
          margin-top: 20px;
          font-size: 1.2rem;
          font-weight: bold;
        }

        .final {
          margin-top: 20px;
          font-size: 1.5rem;
          color: green;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
}