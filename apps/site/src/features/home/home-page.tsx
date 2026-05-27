import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@gaoge-news/ui'

export const HomePage = () => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12">
    <section className="flex flex-col gap-4">
      <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
        在场 | SCENE
      </p>
      <h1 className="max-w-3xl text-5xl font-semibold tracking-tight">
        独立媒体品牌，面向新闻、专题与人物写作
      </h1>
      <p className="max-w-2xl text-lg text-zinc-600">
        先完成可运行的内容站骨架，再逐步接入真实栏目、文章和 SEO 策略。
      </p>
      <div>
        <Button>进入文章</Button>
      </div>
    </section>

    <section className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>最新稿件</CardTitle>
        </CardHeader>
        <CardContent>这里将在下一阶段接入真实文章列表。</CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>专题能力</CardTitle>
        </CardHeader>
        <CardContent>这里将在下一阶段接入专题页和作者页。</CardContent>
      </Card>
    </section>
  </main>
)
