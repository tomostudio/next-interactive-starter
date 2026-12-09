import CmsLink from "@/components/atoms/cms-link"
import SanityImage from "@/components/atoms/sanity-image"
import SanityVideo from "@/components/atoms/sanity-video"
import RichText from "@/components/molecules/rich-text"
import Layout from "@/components/templates/layout"
import type { FooterData } from "@/types"
import type { HomeData } from "./types"

interface HomePageProps {
  footerAPI: FooterData | null
  homeAPI: HomeData | null
}

const HomePage = ({ footerAPI, homeAPI }: HomePageProps) => {
  return (
    <Layout footerData={footerAPI} mainClassName="pt-16">
      <section className="flex min-h-[70vh] flex-col justify-center gap-6 py-20">
        <h1 className="text-4xl md:text-6xl">
          {homeAPI?.title || "Project Name"}
        </h1>
        <RichText value={homeAPI?.description} className="max-w-2xl" />
        <CmsLink
          link={homeAPI?.cta}
          className="w-fit rounded-full border px-5 py-2"
        />
        <SanityImage
          image={homeAPI?.image}
          sizes="(min-width: 1440px) 1400px, 100vw"
          preload
          className="h-auto w-full"
        />
        <SanityVideo video={homeAPI?.video} />
      </section>
    </Layout>
  )
}

export default HomePage
