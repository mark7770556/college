import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-10 md:px-10 md:py-14">
        <h1 className="text-balance text-6xl font-semibold leading-none md:text-8xl">Добро пожаловать</h1>

        <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed md:text-xl">
          На этом сайте вы больше узнаете про OpenAI и узнаете пару интересных фактах про нее !
        </p>

        <div className="mt-10 flex flex-wrap gap-6">
          <Link
            href="/openai"
            className="flex min-w-44 items-center justify-center rounded-sm bg-card px-8 py-4 text-lg font-medium text-card-foreground transition-colors hover:bg-primary"
          >
            OpenAI
          </Link>
          <Link
            href="/fakty"
            className="flex min-w-44 items-center justify-center rounded-sm bg-card px-8 py-4 text-lg font-medium text-card-foreground transition-colors hover:bg-primary"
          >
            Факты
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-start gap-8">
          <div className="relative aspect-[16/11] w-full max-w-xl overflow-hidden rounded-sm">
            <Image
              src="/images/openai-building.png"
              alt="Здание с логотипом OpenAI и отражением неба в стекле"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="relative aspect-square w-72 overflow-hidden rounded-sm">
            <Image
              src="/images/openai-logo-black.png"
              alt="Логотип OpenAI на чёрном фоне"
              fill
              className="object-cover"
            />
          </div>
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
