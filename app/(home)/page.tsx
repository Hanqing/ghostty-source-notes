import Link from 'next/link';
import { ArrowRight, Terminal, Workflow, Layers3 } from 'lucide-react';
import type { ReactNode } from 'react';

export default function HomePage() {
  return (
    <div className="flex flex-col flex-1">
      <section className="mx-auto w-full max-w-6xl px-6 pb-20 pt-20 md:pt-28">
        <div className="max-w-3xl">
          <p className="mb-5 font-mono text-sm uppercase tracking-[0.18em] text-fd-primary">
            Source architecture field notes · Zig / Swift / C
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-fd-foreground md:text-6xl">
            Ghostty 是怎样把终端变成一条高吞吐的图形管线？
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-fd-muted-foreground">
            以本地 `ghostty-main` 源码快照为证据，从进程入口、配置装配、PTY、VT 解析、终端网格、字体与 GPU 渲染，一路拆到 macOS/GTK 运行时和 libghostty C API。
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/docs" className="inline-flex items-center gap-2 rounded-full bg-fd-primary px-5 py-3 text-sm font-medium text-fd-primary-foreground">
              开始阅读 <ArrowRight className="size-4" />
            </Link>
            <a href="https://github.com/Hanqing/ghostty-source-notes" className="inline-flex items-center rounded-full border border-fd-border px-5 py-3 text-sm font-medium">
              GitHub 仓库
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-fd-border bg-fd-muted/30">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-3">
          <Feature icon={<Terminal className="size-5" />} title="沿真实数据流阅读" text="不按目录平铺，而是跟踪 shell 输出如何穿过 parser、Terminal、renderer 和平台表面。" />
          <Feature icon={<Workflow className="size-5" />} title="把线程边界讲清楚" text="重点拆解 IO thread、renderer thread、app thread、mailbox 与 xev 事件循环的协作。" />
          <Feature icon={<Layers3 className="size-5" />} title="连接产品与库" text="同时解释 Ghostty GUI、libghostty、libghostty-vt、C ABI 和 macOS Swift 宿主。" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="rounded-2xl border border-fd-border bg-fd-card p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-fd-muted-foreground">阅读基线</p>
          <p className="mt-3 leading-7 text-fd-muted-foreground">
            这是一份基于本地源码快照的独立学习笔记，不是 Ghostty 官方文档。快照没有 `.git` 元数据，因此正文以文件路径、类型和函数名作为稳定证据；上游版本持续演进时，请优先相信本文记录的源码边界。
          </p>
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-xl border border-fd-border bg-fd-card p-5">
      <div className="flex size-9 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">{icon}</div>
      <h2 className="mt-4 font-medium">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-fd-muted-foreground">{text}</p>
    </div>
  );
}
