import { ConfettiRain } from "./confetti-rain";
import { getPublishedContentsTotal } from "./tabnews";
import styles from "./page.module.css";

const numberFormat = new Intl.NumberFormat("pt-BR");

export default async function Home() {
  const total = await getPublishedContentsTotal();

  return (
    <>
      <ConfettiRain />
      <main className={styles.main}>
        <h1 className={styles.title}>Cuidado: ideias em construção.</h1>
        <p className={styles.lead}>
          Ainda não há nada para ler aqui. O nosso clone do TabNews está sendo
          erguido, peça por peça.
        </p>

        <p className={styles.stat}>
          {total === null ? (
            "O total de publicações do TabNews está indisponível no momento."
          ) : (
            <>
              <strong className={styles.total}>
                {numberFormat.format(total)}
              </strong>
              conteúdos já publicados no TabNews
            </>
          )}
        </p>

        <a className={styles.link} href="https://www.tabnews.com.br">
          Visitar o TabNews oficial
        </a>
      </main>
    </>
  );
}
