import Project from "./project"

export const metadata = { title: "Marketing SOLBIEN a.s. | SOLBIEN" }

export default async function EUProjectsPage({ searchParams }: {
  searchParams: Promise<{ lang?: string | string[] }>
}) {
  const { lang } = await searchParams
  const requested = lang === "cs" ? "CS" : lang === "en" ? "EN" : undefined
  return <Project requested={requested} />
}
