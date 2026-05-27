import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@gaoge-news/ui'

const stats = [
  { label: '稿件', value: '24' },
  { label: '专题', value: '4' },
  { label: '作者', value: '8' },
]

export const DashboardPage = () => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12">
    <section className="flex items-center justify-between">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
          内容后台
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          在场 CMS 启动面板
        </h1>
      </div>
      <Button>新建稿件</Button>
    </section>

    <section className="grid gap-6 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardTitle>{stat.label}</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">
            {stat.value}
          </CardContent>
        </Card>
      ))}
    </section>
  </main>
)
