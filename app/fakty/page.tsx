import Link from "next/link"

export default function FaktyPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 md:px-10 md:py-14">
        <header className="flex flex-wrap items-center gap-6">
          <h1 className="text-5xl font-semibold leading-none md:text-7xl">Факты</h1>
          <nav className="flex flex-wrap gap-5">
            <Link
              href="/"
              className="flex min-w-40 items-center justify-center rounded-sm bg-primary px-7 py-3 text-lg font-medium text-primary-foreground transition-colors hover:bg-card"
            >
              Главная
            </Link>
            <Link
              href="/openai"
              className="flex min-w-40 items-center justify-center rounded-sm bg-primary px-7 py-3 text-lg font-medium text-primary-foreground transition-colors hover:bg-card"
            >
              OpenAI
            </Link>
          </nav>
        </header>

        <div className="mt-12 flex max-w-3xl flex-col gap-8 text-pretty text-lg leading-relaxed md:text-2xl">
          <p>
            Главная цель OpenAI — разработать искусственный интеллект, который сможет выполнять любые интеллектуальные
            задачи на уровне человека или выше.
          </p>
          <p>
            Модель OpenAI Five смогла победить чемпионов мира по игре Dota 2, используя обучение через самообучение
            (reinforcement learning).
          </p>
          <p>
            Современные модели OpenAI иногда демонстрируют сложное поведение, и учёные активно обсуждают безопасность и
            контроль ИИ.
          </p>
        </div>
      </div>

      <footer className="bg-footer">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5 text-lg md:px-10">
          <span>Автор: Абаев Марк</span>
          <span>Группа: ПО2506</span>
        </div>
      </footer>
    </main>
  )
}
