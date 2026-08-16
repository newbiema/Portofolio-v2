'use client'
import { animatePageOut } from '@/utils/animation/animatePage'
import { usePathname, useRouter } from 'next/navigation'
import type { IconType } from 'react-icons'
import { twMerge } from 'tailwind-merge'

interface Props {
  href: string
  label: string
  icon: IconType
}

const TransitionLink = ({ href, label, icon: Icon }: Props) => {
  const router = useRouter()
  const pathname = usePathname()

  const handleClick = () => {
    if (pathname !== href) {
      animatePageOut(href, router)
    }
  }

  return (
    <li
      onClick={handleClick}
      className="group relative cursor-pointer font-semibold"
    >
      <span
        className={twMerge(
          'absolute bottom-0 h-1 w-0 rounded-md bg-orange-primary transition-all duration-300 ease-in-out group-hover:w-full',
          pathname === href && 'w-full',
        )}
      ></span>
      <a className="flex items-center gap-2">
        <Icon aria-hidden="true" className="text-base" />
        {label}
      </a>
    </li>
  )
}

export default TransitionLink
