import type { ComponentType } from "react"
import {
  SiBootstrap,
  SiCss,
  SiDiscord,
  SiDjango,
  SiDocker,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRazorpay,
  SiReact,
} from "react-icons/si"
import {
  Braces,
  Code2,
  Database,
  KeyRound,
  MonitorSmartphone,
  ShieldCheck,
  Waypoints,
} from "lucide-react"

type IconComponent = ComponentType<{ className?: string }>

const iconMap = {
  js: SiJavascript,
  python: SiPython,
  sql: Database,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  bootstrap: SiBootstrap,
  responsive: MonitorSmartphone,
  node: SiNodedotjs,
  django: SiDjango,
  rest: Waypoints,
  auth: ShieldCheck,
  jwt: KeyRound,
  mongo: SiMongodb,
  mysql: SiMysql,
  postgres: SiPostgresql,
  pandas: SiPandas,
  numpy: SiNumpy,
  discord: SiDiscord,
  razorpay: SiRazorpay,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  vscode: Code2,
  postman: SiPostman,
  jwtToken: SiJsonwebtokens,
  braces: Braces,
} satisfies Record<string, IconComponent>

export type TechIconName = keyof typeof iconMap

export function TechIcon({
  name,
  className,
}: {
  name: TechIconName
  className?: string
}) {
  const Icon = iconMap[name] as IconComponent
  return <Icon className={className} />
}
