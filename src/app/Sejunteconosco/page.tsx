import styles from "./sejunte.module.css";

export default function SeJunteConosco() {
  return (
    <div className={styles.container}>
      <h1>Se junte a nós</h1>
      <p className={styles.subtitulo}>
        Preencha o formulário e venha fazer parte do nosso time!
      </p>
      <form className={styles.formulario}>
        <label>
          Nome completo
          <input type="text" name="nome" placeholder="Seu nome" required />
        </label>
        <label>
          E-mail
          <input type="email" name="email" placeholder="seu@email.com" required />
        </label>
        <label>
          Telefone
          <input type="tel" name="telefone" placeholder="(99) 99999-9999" required />
        </label>
        <label>
          Por que quer fazer parte do Mundo a Bordo?
          <textarea name="motivo" rows={3} placeholder="Conte um pouco sobre você..." required />
        </label>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}