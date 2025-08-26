import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.titulo}>
      <h2>Bem vindo ao Mundo a Bordo</h2>
      <p>Explore o mundo com a gente!</p>
      <p>Descubra destinos incríveis, roteiros personalizados e suporte completo para tornar sua viagem inesquecível.</p>
     
      <section className={styles.secao}>
        <h3>Hospedagens em destaque</h3>
        <div className={styles.grid}>
          <div className={styles.card}>
            <img src="https://ac-porto-maravilha.riodejaneiro-hotels.net/data/Images/1920x1080w/9430/943061/943061632/image-rio-de-janeiro-intercity-rio-de-janeiro-porto-maravilha-4.JPEG" width={200} height={120} className={styles.img}/>
            <h4>Hotel Rio Maravilha</h4>
            <p>Rio de Janeiro, Brasil</p>
            <span className={styles.preco}>R$ 350/noite</span>
          </div>
          <div className={styles.card}>
            <img src="https://s3-media0.fl.yelpcdn.com/bphoto/MRAmfyN9YD6xRM8R1F91aQ/348s.jpg" width={200} height={120} className={styles.img}/>
            <h4>Paris Lux Hotel</h4>
            <p>Paris, França</p>
            <span className={styles.preco}>€ 120/noite</span>
          </div>
        </div>
      </section>

      
      <section className={styles.secao}>
        <h3>Passagens aéreas</h3>
        <div className={styles.grid}>
          <div className={styles.card}>
            <img src="https://globalreceptivo.com/wp-content/uploads/2016/07/LISBOA-1.jpg" className={styles.img}/>
            <h4>São Paulo → Lisboa</h4>
            <span className={styles.preco}>R$ 2.500</span>
          </div>
          <div className={styles.card}>
            <img src="https://a.travel-assets.com/findyours-php/viewfinder/images/res70/331000/331437-Quintana-Roo.jpg" width={200} height={120} className={styles.img}/>
            <h4>Rio de Janeiro → Cancún</h4>
            <span className={styles.preco}>R$ 3.200</span>
          </div>
        </div>
      </section>

      
      <section className={styles.promocoes}>
        <h3>Promoções de Viagens</h3>
        <div className={styles.grid}>
          <div className={styles.promoCard}>
            <img src="https://uploads.grupodicas.com/2023/12/praia-salvador.jpeg" width={200} height={120} className={styles.img}/>
            <h4>Salvador - 5 noites</h4>
            <p>Hospedagem + Passagem</p>
            <span className={styles.precoPromo}>R$ 1.800</span>
          </div>
          <div className={styles.promoCard}>
            <img src="https://media.staticontent.com/media/pictures/9804ef39-84a4-4011-9d10-7566f9c92945" alt="Promoção Gramado" width={200} height={120} className={styles.img}/>
            <h4>Gramado - 3 noites</h4>
            <p>Hospedagem + Café da manhã</p>
            <span className={styles.precoPromo}>R$ 950</span>
          </div>
        </div>
        <div className={styles.promoCard}>
            <img src="https://oficinadeinverno.com.br/cdn/shop/articles/eiffel-tower-sunrise1.jpg?v=1659494576" width={200} height={120} className={styles.img}/>
            <h4>Paris - 5 noites</h4>
            <p>Hospedagem + Passagem</p>
            <span className={styles.precoPromo}>R$ 3.500</span>
          </div>
           
      </section>
    </div>
  );
}