import Container from "@/components/atoms/container"
import Link from "@/components/atoms/link"
import RichText from "@/components/molecules/rich-text"
import type { FooterData } from "@/types"

interface FooterProps {
  footerData?: FooterData | null
}

const Footer = ({ footerData }: FooterProps) => {
  return (
    <footer className="w-full py-10">
      <Container innerClassName="flex flex-col gap-4 md:flex-row md:justify-between">
        <RichText value={footerData?.description} className="max-w-md" />
        <div className="flex flex-col gap-2">
          {footerData?.email && (
            <Link href={`mailto:${footerData.email}`}>{footerData.email}</Link>
          )}
          {footerData?.socials?.map((social) => (
            <Link
              key={social._key ?? social.link}
              href={social.link ?? "#"}
              newTab
            >
              {social.name}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  )
}

export default Footer
