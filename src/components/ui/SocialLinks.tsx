
import { BriefcaseBusiness, CodeXml, Mail } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Jesse-creat",
    icon: CodeXml,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/anton-atmoko-ab8723398",
    icon: BriefcaseBusiness,
  },
  {
    name: "Email",
    href: "mailto:antonatmoko2@gmail.com",
    icon: Mail,
  },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.href}
            target={social.name === "Email" ? undefined : "_blank"}
            rel={
              social.name === "Email"
                ? undefined
                : "noopener noreferrer"
            }
            aria-label={social.name}
            title={social.name}
            className="flex h-10 w-10 items-center justify-center border border-[#e5e5e5] text-[#666] transition-colors duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-white"
          >
            <Icon size={19} />
          </a>
        );
      })}
    </div>
  );
}
