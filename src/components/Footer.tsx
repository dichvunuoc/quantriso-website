import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import Logo from "./Logo";

const FOOTER_LINKS = {
  ecosystem: [
    { label: "Chợ Ứng dụng", href: "/he-sinh-thai/cho-ung-dung" },
    { label: "Tư vấn", href: "/he-sinh-thai/tu-van" },
    { label: "Đào tạo", href: "/he-sinh-thai/dao-tao" },
    { label: "AI Agent", href: "/he-sinh-thai/ai-agent" },
    { label: "QTS iOT", href: "/he-sinh-thai/qts-iot" },
  ],
  solutions: [
    { label: "Chính quyền địa phương", href: "/giai-phap/chinh-quyen-dia-phuong" },
    { label: "Trường học", href: "/giai-phap/truong-hoc" },
    { label: "Doanh nghiệp", href: "/giai-phap/doanh-nghiep" },
  ],
  company: [
    { label: "Về chúng tôi", href: "/ve-chung-toi" },
    { label: "Tin tức", href: "/news" },
    { label: "Liên hệ", href: "/contact" },
    { label: "Hệ sinh thái", href: "/he-sinh-thai" },
    { label: "Giải pháp", href: "/giai-phap" },
  ],
  support: [
    { label: "Trung tâm trợ giúp", href: "/contact" },
    { label: "Đặt lịch tư vấn", href: "/contact" },
    { label: "Chợ Ứng dụng", href: "/he-sinh-thai/cho-ung-dung" },
  ],
} as const;

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "YouTube", href: "#", icon: Youtube },
] as const;

const CONTACT = {
  email: "info@quantriso.vn",
  phone: "+84 981 325 335",
  phoneHref: "tel:+84981325335",
  address:
    "Tầng 4, Tòa C+ Office, tổ 28 P. Thành Thái, Dịch Vọng, Cầu Giấy, Hà Nội",
  hours: "Thứ 2 – Thứ 6: 8:00 – 18:00",
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.0814041214635!2d105.79334507535523!3d21.02942858062008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab2ba3b01d57%3A0xd718dffcf096e08b!2sC%2B%20Office!5e0!3m2!1svi!2s!4v1752575684476!5m2!1svi!2s",
} as const;

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">
      {/* CTA strip */}
      <div className="border-y border-slate-900 bg-slate-950">
        <div className="container mx-auto flex flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-xl font-extrabold text-white">
              Sẵn sàng chuyển đổi số cùng Quản trị số?
            </p>
            <p className="mt-1.5 text-sm text-slate-400 font-medium">
              Đội ngũ chuyên gia của chúng tôi sẵn sàng đồng hành tư vấn lộ trình chi tiết.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/10 cursor-pointer"
          >
            Liên hệ tư vấn miễn phí
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Logo width={44} height={44} color1="#60a5fa" color2="#facc15" />
              <span className="text-xl font-bold tracking-tight">Quản trị số</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Nền tảng quản trị doanh nghiệp số hàng đầu Việt Nam. Đồng hành
              cùng hàng nghìn doanh nghiệp trong hành trình chuyển đổi số.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-blue-500/50 hover:bg-blue-600/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
              <a
                href="#"
                aria-label="Zalo"
                className="flex h-9 min-w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-2 text-xs font-semibold text-slate-400 transition-colors hover:border-blue-500/50 hover:bg-blue-600/10 hover:text-white"
              >
                Zalo
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <FooterColumn title="Hệ sinh thái" links={FOOTER_LINKS.ecosystem} />
            <FooterColumn title="Giải pháp" links={FOOTER_LINKS.solutions} />
            <FooterColumn title="Công ty" links={FOOTER_LINKS.company} />
            <FooterColumn title="Hỗ trợ" links={FOOTER_LINKS.support} />
          </div>
        </div>

        {/* Contact + Map */}
        <div className="mt-14 grid gap-8 border-t border-white/10 pt-12 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Liên hệ
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group flex items-start gap-3 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400 group-hover:bg-blue-600/20">
                    <Mail className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-slate-500">
                      Email
                    </span>
                    {CONTACT.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="group flex items-start gap-3 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400 group-hover:bg-blue-600/20">
                    <Phone className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-slate-500">
                      Hotline
                    </span>
                    {CONTACT.phone}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-slate-500">
                    Văn phòng
                  </span>
                  {CONTACT.address}
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400">
                  <Clock className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-slate-500">
                    Giờ làm việc
                  </span>
                  {CONTACT.hours}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Bản đồ
            </h3>
            <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
              <iframe
                src={CONTACT.mapUrl}
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí văn phòng Quản trị số"
                className="block w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-slate-950/80">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Quản trị số. Tất cả quyền được bảo lưu.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/ve-chung-toi" className="transition-colors hover:text-slate-300">
              Về chúng tôi
            </Link>
            <Link href="/contact" className="transition-colors hover:text-slate-300">
              Liên hệ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
