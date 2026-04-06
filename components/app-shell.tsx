import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

type AppShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function AppShell({ title, subtitle, children }: AppShellProps) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 px-4 py-6 sm:py-8">
      <Link href="/" className="rounded-xl bg-zinc-950 p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:bg-black">
        <Image
          src="/imposterr-logo.svg"
          alt="Imposterr"
          width={760}
          height={120}
          className="h-auto w-full"
          priority
        />
      </Link>
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h1>
        {subtitle ? (
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">{subtitle}</p>
        ) : null}
      </header>
      {children}
    </main>
  );
}


