import { ConfettiRain } from "./confetti-rain";
import { getPublishedContentsTotal } from "./tabnews";

const numberFormat = new Intl.NumberFormat("pt-BR");

export default async function Home() {
  const total = await getPublishedContentsTotal();

  return (
    <>
      <ConfettiRain />
      {/* Sizes follow the smaller of width and height so the page fits without scrolling */}
      <main className="mx-auto flex w-full max-w-[60rem] flex-1 flex-col items-center justify-center gap-[clamp(0.75rem,3.5dvh,2rem)] px-[clamp(1.25rem,5vw,3rem)] py-[clamp(0.75rem,3dvh,2rem)] text-center">
        <h1 className="font-display text-[clamp(1.75rem,min(9vw,12dvh),6.5rem)] leading-none font-extrabold tracking-[-0.035em] text-balance">
          Cuidado: ideias em construção.
        </h1>
        <p className="max-w-[34rem] text-[clamp(0.95rem,2.8dvh,1.25rem)] leading-normal text-balance">
          Ainda não há nada para ler aqui. O nosso clone do TabNews está sendo
          erguido, peça por peça.
        </p>

        <p className="w-full max-w-[34rem] border-t border-line pt-[clamp(0.75rem,3dvh,2rem)] text-muted">
          {total === null ? (
            "O total de publicações do TabNews está indisponível no momento."
          ) : (
            <>
              <strong className="block font-display text-[clamp(2rem,10dvh,4.5rem)] leading-[1.1] font-extrabold text-ink tabular-nums">
                {numberFormat.format(total)}
              </strong>
              conteúdos já publicados no TabNews
            </>
          )}
        </p>

        <a
          className="rounded-lg bg-warning px-6 py-[clamp(0.5rem,2dvh,0.9rem)] font-bold text-warning-ink hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
          href="https://www.tabnews.com.br"
        >
          Visitar o TabNews oficial
        </a>
      </main>
    </>
  );
}
