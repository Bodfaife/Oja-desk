import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { Product, Site } from "@/types";
import { cx, naira } from "@/lib/utils";
import { ProductArt } from "@/components/ui/art";
import { fonts, templates } from "./templates";

export type SectionId = "header" | "hero" | "products" | "services" | "about" | "contact" | "footer";
/** The customer's website. Sized with container queries so desktop and phone previews are both truthful. */
export function SitePreview({ site, products, selected, onSelect }: { site: Site; products: Product[]; selected?: SectionId; onSelect?: (s: SectionId) => void }) {
  const paper = templates.find((t) => t.id === site.template)?.paper ?? "#fff";
  const head = { fontFamily: fonts[site.font] };
  const goods = products.filter((p) => p.kind === "product").slice(0, site.columns * 2);
  const services = products.filter((p) => p.kind === "service").slice(0, 4);
  const box = (id: SectionId, className: string) => ({
    className: cx(className, onSelect && "cursor-pointer -outline-offset-2 hover:outline-2 hover:outline-dashed hover:outline-blue-400", selected === id && "outline-2 outline-solid !outline-blue-600"),
    onClick: onSelect ? () => onSelect(id) : undefined,
  });
  const label = { header: "Header" };
  return (
    <div className="@container text-left" style={{ background: paper, color: "#17181c" }}>
      <div {...box("header", "flex items-center justify-between gap-3 border-b border-black/10 px-5 py-3")} title={onSelect ? label.header : undefined}>
        <span className="flex items-center gap-2 text-sm font-bold" style={head}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {site.logo && <img src={site.logo} alt="" className="size-7 rounded object-cover" />}{site.name}
        </span>
        <span className="hidden gap-4 text-xs opacity-70 @lg:flex">{site.nav.map((n) => <span key={n}>{n}</span>)}</span>
        <span className="text-xs font-semibold @lg:hidden">Menu</span>
      </div>
      <div {...box("hero", cx("grid items-center gap-6 px-5 py-8 @lg:py-12", site.layout === "split" ? "@lg:grid-cols-2" : "justify-items-center text-center"))}>
        <div>
          <p className="text-2xl font-bold leading-tight @lg:text-4xl" style={head}>{site.heroTitle}</p>
          <p className={cx("mt-3 max-w-md text-sm opacity-75", site.layout === "centered" && "mx-auto")}>{site.heroText}</p>
          <span className="mt-5 inline-block rounded-md px-4 py-2 text-xs font-bold text-white" style={{ background: site.accent }}>{site.cta}</span>
        </div>
        {site.heroImage
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={site.heroImage} alt="" className="aspect-[4/3] w-full max-w-md rounded-xl object-cover" />
          : <div className="grid w-full max-w-md grid-cols-5 gap-2 rounded-xl p-3" style={{ background: site.accent }}>
              <ProductArt art={goods[0]?.art ?? "basket"} image={goods[0]?.image} className="col-span-3 row-span-2 aspect-[3/4] size-full rounded-lg" />
              <ProductArt art={goods[1]?.art ?? "pot"} image={goods[1]?.image} className="col-span-2 aspect-square size-full rounded-lg" />
              <ProductArt art={goods[2]?.art ?? "mug"} image={goods[2]?.image} className="col-span-2 aspect-square size-full rounded-lg" />
            </div>}
      </div>
      {site.sections.products && (
        <div {...box("products", "px-5 py-7")}>
          <p className="mb-4 text-lg font-bold" style={head}>Our products</p>
          {goods.length ? (
            <div className={cx("grid grid-cols-2 gap-3", site.columns === 3 && "@lg:grid-cols-3")}>
              {goods.map((p) => (
                <div key={p.id}>
                  <ProductArt art={p.art} image={p.image} className="aspect-square w-full rounded-lg" />
                  <p className="mt-2 truncate text-xs font-semibold">{p.name}</p>
                  <p className="text-xs"><b style={{ color: site.accent }}>{naira(p.discount || p.price)}</b>{!!p.discount && <s className="ml-1.5 opacity-50">{naira(p.price)}</s>}</p>
                </div>
              ))}
            </div>
          ) : <p className="text-xs opacity-60">Products you add will appear here.</p>}
        </div>
      )}
      {site.sections.services && services.length > 0 && (
        <div {...box("services", "px-5 py-7")}>
          <p className="mb-3 text-lg font-bold" style={head}>Services</p>
          {services.map((s) => <div key={s.id} className="flex justify-between gap-3 border-t border-black/10 py-2.5 text-xs"><span>{s.name}</span><b>{naira(s.price)}</b></div>)}
        </div>
      )}
      {site.sections.about && <div {...box("about", "px-5 py-7")}><p className="mb-2 text-lg font-bold" style={head}>About us</p><p className="max-w-lg text-sm opacity-75">{site.about}</p></div>}
      <div {...box("contact", "grid gap-2 px-5 py-7 text-xs")}>
        <p className="mb-1 text-lg font-bold" style={head}>Visit or call us</p>
        {site.sections.location && <p className="flex items-center gap-2"><MapPin size={14} />{site.address}</p>}
        <p className="flex items-center gap-2"><Phone size={14} />{site.phone}</p>
        <p className="opacity-70">{site.email}</p>
        {site.sections.whatsapp && <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#1da851] px-4 py-2 font-bold text-white"><MessageCircle size={14} />Chat on WhatsApp</span>}
      </div>
      <div {...box("footer", "px-5 py-4 text-[11px] text-white")} style={{ background: site.accent }}>{site.footer}</div>
    </div>
  );
}
