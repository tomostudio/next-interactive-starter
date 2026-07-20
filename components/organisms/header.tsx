import Link from "next/link"
import Container from "@/components/atoms/container"

/**
 * Di-mount di app/wrapper.tsx, di luar #scroll-container, supaya tidak remount
 * tiap pindah route. Karena itu atribut data-scroll-sticky locomotive tidak
 * lagi dipakai — position: fixed justru bekerja natif begitu elemennya berada
 * di luar container yang di-transform locomotive.
 */
export default function Header() {
  return (
    <header className="py-4 bg-gray-200 mb-4 md:mb-6 xl:mb-8 fixed top-0 left-0 right-0 w-full z-10">
      <Container>
        <div className="flex flex-wrap">
          <Link href="/" className="mb-1 md:mb-0">
            Next x Tailwind x Motion x Locomotive
          </Link>

          <nav className="ml-auto flex space-x-3 w-full text-sm md:text-base md:w-auto">
            <Link href="/">Home</Link>
            <Link href="/alt/lenis-with-gsap">Lenis with GSAP</Link>
            <Link href="/alt/loco-no-smooth">Loco no Smooth</Link>
            <Link href="/alt/new-loco-trigger">New Loco Trigger</Link>
            <Link href="/alt/new-trigger-apply">New Trigger Apply</Link>
            <Link href="/alt/new-trigger">New Trigger</Link>
            <Link href="/alt/no-loco">No Loco</Link>
          </nav>
        </div>
      </Container>
    </header>
  )
}
