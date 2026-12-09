"use client"

import CmsLink from "@/components/atoms/cms-link"
import Container from "@/components/atoms/container"
import Link from "@/components/atoms/link"
import type { SettingData } from "@/types"

interface HeaderProps {
  settingAPI: SettingData | null
}

const Header = ({ settingAPI }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <Container innerClassName="flex h-16 items-center justify-between">
        <Link href="/" className="font-medium">
          {settingAPI?.webTitle || "Project Name"}
        </Link>
        {!!settingAPI?.menu?.length && (
          <nav aria-label="Main">
            <ul className="flex gap-6">
              {settingAPI.menu.map((item) => (
                <li key={item._key}>
                  <CmsLink link={item} />
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </header>
  )
}

export default Header
