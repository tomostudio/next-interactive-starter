import { PortableText } from "@portabletext/react"
import Image from "next/image"
import Layout from "@/components/templates/layout"
import type { FooterData } from "@/types"
import type { HomeData } from "./types"

interface HomePageProps {
  footerAPI: FooterData | null
  homeAPI: HomeData | null
}

const HomePage = ({ footerAPI, homeAPI }: HomePageProps) => {
  const image = homeAPI?.image?.asset
  const { width, height } = image?.metadata?.dimensions ?? {}

  return (
    <Layout footerData={footerAPI} mainClassName="pt-16">
      <section className="flex min-h-[70vh] flex-col justify-center gap-6 py-20">
        <h1 className="text-4xl md:text-6xl">
          {homeAPI?.title || "Project Name"}
        </h1>
        {homeAPI?.description && (
          <div className="max-w-2xl">
            <PortableText value={homeAPI.description} />
          </div>
        )}
        {image?.url && width && height && (
          <Image
            src={image.url}
            alt={homeAPI?.image?.alt || ""}
            width={width}
            height={height}
            sizes="(min-width: 1440px) 1400px, 100vw"
            className="h-auto w-full"
          />
        )}
      </section>
    </Layout>
  )
}

export default HomePage
