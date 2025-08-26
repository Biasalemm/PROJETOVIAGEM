import "./contato.css";

export default function Contato() {
  return (
    <div className="container-contato">
      <h2>Contato</h2>
      <p>Entre em contato conosco pelas redes sociais:</p>
      <div className="redes">
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">
          <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" className="icon"/>
          Instagram
        </a>
        <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer">
          <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" className="icon"/>
          Facebook
        </a>
      </div>
    </div>
  );
}