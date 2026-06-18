import Link from "next/link"
import Image from "next/image"

export default function OpenAIPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 md:px-10 md:py-14">
        <header className="flex flex-wrap items-center gap-6">
          <h1 className="text-5xl font-semibold leading-none md:text-7xl">OpenAI</h1>
          <nav className="flex flex-wrap gap-5">
            <Link
              href="/fakty"
              className="flex min-w-40 items-center justify-center rounded-sm bg-card px-7 py-3 text-lg font-medium text-card-foreground transition-colors hover:bg-primary"
            >
              Факты
            </Link>
            <Link
              href="/"
              className="flex min-w-40 items-center justify-center rounded-sm bg-primary px-7 py-3 text-lg font-medium text-primary-foreground transition-colors hover:bg-card"
            >
              Главная
            </Link>
          </nav>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
            <Image
              src="/images/openai-robot.png"
              alt="Робот OpenAI смотрит на экран с надписью OpenAI"
              fill
              className="object-cover"
              priority
            />
          </div>
          <p className="text-pretty text-lg leading-relaxed md:text-xl">
            OpenAI — одна из ведущих компаний мира в области искусственного интеллекта. Она была основана в 2015 году
            группой предпринимателей и исследователей, среди которых были Илон Маск и Сэм Альтман. Главная цель компании —
            создавать искусственный интеллект, который приносит пользу всему человечеству.
          </p>
        </div>

        <p className="mt-10 text-pretty text-lg leading-relaxed md:text-xl">
          OpenAI наиболее известна благодаря созданию ChatGPT — продвинутого ИИ-помощника, способного отвечать на вопросы,
          писать тексты, решать задачи и помогать людям осваивать новые навыки. Миллионы пользователей по всему миру
          ежедневно используют ChatGPT для учёбы, работы и творчества.
        </p>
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
