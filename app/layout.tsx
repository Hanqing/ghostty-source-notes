import { Provider } from '@/components/provider';
import type { Metadata } from 'next';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://hanqing.github.io/ghostty-source-notes/'),
  title: {
    default: 'Ghostty 源码拆解',
    template: '%s · Ghostty 源码拆解',
  },
  description: '从进程入口到 GPU 帧的 Ghostty 中文源码拆解。',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
