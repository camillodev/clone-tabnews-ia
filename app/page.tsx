import { Votes } from "./votes";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <header className={styles.topbar}>
        <span className={styles.brand}>clone-tabnews-ia</span>
      </header>

      <main className={styles.main}>
        <article className={styles.post}>
          <Votes />
          <div>
            <h1 className={styles.title}>Olá, mundo!</h1>
            <p className={styles.byline}>Publicado por você, agora mesmo</p>
            <p className={styles.text}>
              Este é o primeiro post do seu clone do TabNews. Para escrever o
              próximo capítulo, edite o arquivo <code>app/page.tsx</code> e salve.
              A página atualiza sozinha.
            </p>
          </div>
        </article>
      </main>
    </>
  );
}
