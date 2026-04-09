
//import './Card.css';
//import styles from './Card.module.css';
//import styles from './Card.module.sass';
import styles from './Card.module.scss';

function Card() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <img className={styles.image} src="https://images.unsplash.com/photo-1761839257647-df30867afd54?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Placeholder" />
                <h2 className={styles.title}>Card Dggi 🐝</h2>
                <div className={styles.description}>
                    <p>Descripción</p>
                    <p>
                        Soy un programandor que recien estoy aprendiendo
                        React, apalancandome de las clases de Platzi y 
                        tambien de las tecnologias que ya tenia 
                        conocomiento como Angular y Vue.
                    </p>
                </div>
                <div className={styles.buttons}>
                    <button className={styles.button}>Instagram</button>
                    <button className={styles.button}>Twitter</button>
                    <button className={styles.button}>Github</button>
                    <button className={styles.button}>Ver más</button>
                </div>
            </div>
        </div>
    );
}

export default Card;