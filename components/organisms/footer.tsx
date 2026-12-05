import { PortableText } from "@portabletext/react"
import Container from "@/components/atoms/container"
import type { FooterData } from "@/types"

interface FooterProps {
  footerData?: FooterData | null
}

const Footer = ({ footerData }: FooterProps) => {
  return (
    <footer className="w-full py-10">
      <Container innerClassName="flex flex-col gap-4 md:flex-row md:justify-between">
        {footerData?.description && (
          <div className="max-w-md">
            <PortableText value={footerData.description} />
          </div>
        )}
        <div className="flex flex-col gap-2">
          {footerData?.email && (
            <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
          )}
          {footerData?.socials?.map((social) => (
            <a
              key={social._key ?? social.link}
              href={social.link}
              target="_blank"
              rel="noreferrer"
            >
              {social.name}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  )
}

export default Footer
