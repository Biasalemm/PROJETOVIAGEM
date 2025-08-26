import "./page.sobrenos.css";
import React from "react";
export default function Sobrenos() {
  return (
    <div className="sobrenos-container">
      <h3 className="sobrenos-titulo">Sobre nós</h3>
      <p className="sobrenos-texto">
        Somos uma agência de viagens dedicada a criar experiências únicas e memoráveis para nossos clientes.
      </p>
      <p className="sobrenos-texto">
        Nossa missão é proporcionar viagens que inspirem, conectem e transformem vidas.
      </p>
      <div className="sobrenos-img-container">
        <img
          src="https://blog.blablacar.com.br/wp-content/uploads/2024/05/como-planejar-uma-viagem.webp"
          alt="Equipe Mundo a Bordo"
          className="sobrenos-img"
        />
      </div>
      <p className="sobrenos-texto">
        Mundo a Bordo é uma agência de viagens especializada em criar experiências inesquecíveis tanto no Brasil quanto no exterior.
      </p>
      <p className="sobrenos-texto">
        Oferecemos roteiros personalizados, suporte completo antes e durante a viagem e opções que atendem desde passeios culturais e relaxantes até aventuras cheias de emoção. Nosso objetivo é transformar cada destino em uma lembrança única, garantindo conforto, segurança e praticidade para todos os viajantes.
      </p>
      <p className="sobrenos-destaque">
        Venha viajar conosco e descubra o mundo de uma forma nova e emocionante!
      </p>
    </div>
  );
}