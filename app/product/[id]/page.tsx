"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronLeft, Minus, Plus, ChevronDown, Leaf, Heart, Award, Recycle, Star, Check } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"

const products: Record<string, {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  originalPrice: number | null
  image: string
  sizes: string[]
  details: string
  howToUse: string
  ingredients: string
  delivery: string
}> = {
  "radiance-serum": {
    id: "radiance-serum",
    name: "Radiance Serum",
    tagline: "Ilumina tu brillo natural",
    description: "Un suero ligero de rapida absorcion con vitamina C y extractos botanicos. Disenado para iluminar, unificar el tono y revelar la luminosidad natural de tu piel.",
    price: 68,
    originalPrice: null,
    image: "/images/products/serum.jpg",
    sizes: ["30ml", "50ml"],
    details: "Nuestro Radiance Serum combina 15% de vitamina C estabilizada con aceite de rosa mosqueta y extracto de espino amarillo. La formula penetra en profundidad para tratar manchas y tono desigual mientras protege frente a agresores ambientales. Apto para todo tipo de piel.",
    howToUse: "Aplica 3-4 gotas sobre rostro y cuello limpios por la manana y la noche. Da pequenos toques hasta su absorcion. Continua con tu hidratante IZ Beauty favorita. Para mejores resultados, usalo de forma constante durante 4-6 semanas.",
    ingredients: "Aqua, Ascorbic Acid (Vitamin C), Rosa Canina Seed Oil, Hippophae Rhamnoides Oil, Glycerin, Niacinamide, Tocopherol (Vitamin E), Ferulic Acid, Aloe Barbadensis Leaf Juice, Citrus Aurantium Dulcis Peel Oil, Lavandula Angustifolia Oil.",
    delivery: "Envio estandar gratis en pedidos superiores a $50. Envio express disponible al finalizar la compra. Todos los pedidos se despachan en 1-2 dias habiles. Se aceptan devoluciones dentro de 30 dias si el producto esta sin uso y sellado."
  },
  "hydra-cream": {
    id: "hydra-cream",
    name: "Hydra Cream",
    tagline: "Hidratacion profunda, confort duradero",
    description: "Una crema rica pero ligera que aporta hidratacion intensa sin pesadez. Formulada con acido hialuronico y mantecas botanicas para nutricion todo el dia.",
    price: 54,
    originalPrice: null,
    image: "/images/products/moisturizer.jpg",
    sizes: ["50ml", "100ml"],
    details: "Hydra Cream incorpora acido hialuronico de distintos pesos moleculares para hidratar cada capa de la piel. La manteca de karite y el aceite de jojoba sellan la hidratacion, mientras el escualano deja un acabado sedoso y no graso.",
    howToUse: "Despues de la limpieza y el suero, aplica una pequena cantidad en rostro y cuello. Masajea suavemente con movimientos ascendentes. Usala manana y noche como ultimo paso de tu rutina.",
    ingredients: "Aqua, Butyrospermum Parkii Butter, Simmondsia Chinensis Seed Oil, Sodium Hyaluronate, Squalane, Glycerin, Cetearyl Alcohol, Calendula Officinalis Extract, Chamomilla Recutita Extract, Tocopherol.",
    delivery: "Envio estandar gratis en pedidos superiores a $50. Envio express disponible al finalizar la compra. Todos los pedidos se despachan en 1-2 dias habiles. Se aceptan devoluciones dentro de 30 dias si el producto esta sin uso y sellado."
  },
  "gentle-cleanser": {
    id: "gentle-cleanser",
    name: "Gentle Cleanser",
    tagline: "Limpia sin compromisos",
    description: "Un limpiador botanico calmante que elimina impurezas respetando el equilibrio natural de tu piel. Ideal para piel sensible y uso diario.",
    price: 38,
    originalPrice: 48,
    image: "/images/products/cleanser.jpg",
    sizes: ["150ml", "250ml"],
    details: "Nuestro Gentle Cleanser usa tensioactivos derivados del coco que limpian eficazmente sin resecar. Enriquecido con manzanilla, extracto de avena y aloe vera, calma la piel mientras limpia. Balanceado en pH y probado dermatologicamente.",
    howToUse: "Humedece el rostro con agua tibia. Aplica una pequena cantidad en las yemas de los dedos y masajea con movimientos circulares. Enjuaga bien. Usalo manana y noche.",
    ingredients: "Aqua, Coco-Glucoside, Glycerin, Avena Sativa Kernel Extract, Aloe Barbadensis Leaf Juice, Chamomilla Recutita Extract, Panthenol, Allantoin, Citric Acid, Benzyl Alcohol, Potassium Sorbate.",
    delivery: "Envio estandar gratis en pedidos superiores a $50. Envio express disponible al finalizar la compra. Todos los pedidos se despachan en 1-2 dias habiles. Se aceptan devoluciones dentro de 30 dias si el producto esta sin uso y sellado."
  },
  "renewal-oil": {
    id: "renewal-oil",
    name: "Renewal Oil",
    tagline: "Nutre en profundidad, brilla siempre",
    description: "Una mezcla lujosa de aceites botanicos que nutre y repara la piel durante la noche. Despierta con una piel mas suave y flexible.",
    price: 72,
    originalPrice: null,
    image: "/images/products/oil.jpg",
    sizes: ["30ml", "50ml"],
    details: "Renewal Oil combina aceites de argan, rosa mosqueta y marula con vitamina E para una nutricion intensiva nocturna. Este aceite seco se absorbe rapido y deja la piel suave sin residuos.",
    howToUse: "Aplica 4-6 gotas en las palmas y calienta entre las manos. Presiona suavemente sobre rostro y cuello como ultimo paso de tu rutina nocturna. Tambien puedes mezclarlo con tu hidratante.",
    ingredients: "Argania Spinosa Kernel Oil, Rosa Canina Seed Oil, Sclerocarya Birrea Seed Oil, Tocopherol, Rosa Damascena Flower Oil, Lavandula Angustifolia Oil, Helianthus Annuus Seed Oil, Limonene, Linalool.",
    delivery: "Envio estandar gratis en pedidos superiores a $50. Envio express disponible al finalizar la compra. Todos los pedidos se despachan en 1-2 dias habiles. Se aceptan devoluciones dentro de 30 dias si el producto esta sin uso y sellado."
  }
}

const benefits = [
  { icon: Leaf, label: "100% natural" },
  { icon: Heart, label: "Libre de crueldad" },
  { icon: Recycle, label: "Ecoamigable" },
  { icon: Award, label: "Aprobado por expertos" }
]

type AccordionSection = "details" | "howToUse" | "ingredients" | "delivery"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const product = products[productId] || products["radiance-serum"]

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState<AccordionSection | null>("details")
  const [isAdded, setIsAdded] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  const toggleAccordion = (section: AccordionSection) => {
    setOpenAccordion(openAccordion === section ? null : section)
  }

  const handleAddToCart = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const accordionItems: { key: AccordionSection; title: string; content: string }[] = [
    { key: "details", title: "Detalles", content: product.details },
    { key: "howToUse", title: "Como usar", content: product.howToUse },
    { key: "ingredients", title: "Ingredientes", content: product.ingredients },
    { key: "delivery", title: "Envios y devoluciones", content: product.delivery }
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground boty-transition mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Volver a la tienda
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-card boty-shadow">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="mb-8">
                <span className="text-sm tracking-[0.3em] uppercase text-primary mb-2 block">
                  Esenciales IZ Beauty
                </span>
                <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-3">
                  {product.name}
                </h1>
                <p className="text-lg text-muted-foreground italic mb-4">
                  {product.tagline}
                </p>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(128 resenas)</span>
                </div>

                <p className="text-foreground/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-3xl font-medium text-foreground">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">Tamano</label>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full text-sm boty-transition boty-shadow ${
                        selectedSize === size
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground hover:bg-card/80"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="text-sm font-medium text-foreground mb-3 block">Cantidad</label>
                <div className="inline-flex items-center gap-4 bg-card rounded-full px-2 py-2 boty-shadow">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground boty-transition"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground boty-transition"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm tracking-wide boty-transition boty-shadow ${
                    isAdded
                      ? "bg-primary/80 text-primary-foreground"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      Agregado al carrito
                    </>
                  ) : (
                    "Agregar al carrito"
                  )}
                </button>
                <button
                  type="button"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-foreground/5"
                >
                  Comprar ahora
                </button>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.label}
                    className="flex flex-col items-center gap-2 p-4 boty-shadow bg-transparent shadow-none rounded-md"
                  >
                    <benefit.icon className="w-5 h-5 text-primary" />
                    <span className="text-xs text-muted-foreground text-center">{benefit.label}</span>
                  </div>
                ))}
              </div>

              {/* Accordion */}
              <div className="border-t border-border/50">
                {accordionItems.map((item) => (
                  <div key={item.key} className="border-b border-border/50">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.key)}
                      className="w-full flex items-center justify-between py-5 text-left"
                    >
                      <span className="font-medium text-foreground">{item.title}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground boty-transition ${
                          openAccordion === item.key ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden boty-transition ${
                        openAccordion === item.key ? "max-h-96 pb-5" : "max-h-0"
                      }`}
                    >
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
