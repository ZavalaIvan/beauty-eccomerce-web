"use client"

import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

const footerLinks = {
  shop: [
    { name: "Todos los productos", href: "/shop" },
    { name: "Sueros", href: "/shop?category=serums" },
    { name: "Hidratantes", href: "/shop?category=moisturizers" },
    { name: "Limpiadores", href: "/shop?category=cleansers" },
    { name: "Sets de regalo", href: "/shop" },
  ],
  about: [
    { name: "Nuestra historia", href: "/" },
    { name: "Ingredientes", href: "/" },
    { name: "Sostenibilidad", href: "/" },
    { name: "Prensa", href: "/" },
  ],
  support: [
    { name: "Contactanos", href: "/" },
    { name: "Preguntas frecuentes", href: "/" },
    { name: "Envios", href: "/" },
    { name: "Devoluciones", href: "/" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card pt-20 pb-10 relative overflow-hidden">
      {/* Giant Background Text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0">
        <span className="font-serif text-[200px] sm:text-[200px] md:text-[400px] lg:text-[400px] xl:text-[400px] font-bold text-white/20 whitespace-nowrap leading-none">
          IZ Beauty
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-serif text-3xl text-foreground mb-4">IZ Beauty</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Cuidado natural para quienes creen que la belleza debe sentirse tan bien como se ve.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 boty-shadow">
                <Instagram className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 boty-shadow">
                <Facebook className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 boty-shadow">
                <Twitter className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-medium text-foreground mb-4">Tienda</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground boty-transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h3 className="font-medium text-foreground mb-4">Nosotros</h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground boty-transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-medium text-foreground mb-4">Soporte</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground boty-transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">(c) {new Date().getFullYear()} IZ Beauty. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground boty-transition">
                Politica de privacidad
              </Link>
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground boty-transition">
                Terminos del servicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
