import Research from "@/app/research/research"

export const metadata = { title: "BIOS | SOLBIEN", robots: process.env.VERCEL_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false } }

export default function Page() {
  return <Research slug="bios" />
}
