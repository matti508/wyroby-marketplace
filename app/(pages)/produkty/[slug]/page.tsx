import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, ArrowLeft } from "lucide-react";
import { products, getProductBySlug, getProductsByArtisan } from "../../../lib/mock-data";
import { AddToCartButton } from "../../../components/shared/AddToCartButton";
import { WishlistButton } from "../../../components/shared/WishlistButton";
import { CompareButton } from "../../../components/shared/CompareButton";
import { ProductGallery } from "../../../components/product/ProductGallery";
import { ProductTabs } from "../../../components/product/ProductTabs";
import { ProductReviews, ProductRatingBadge } from "../../../components/product/ProductReviews";
import { RecentlyViewed } from "../../../components/product/RecentlyViewed";
import { RecentlyViewedTracker } from "./RecentlyViewedTracker";
import { ProductJsonLd, BreadcrumbJsonLd } from "../../../components/seo/ProductJsonLd";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Nie znaleziono — WYROBY" };
  return {
    title: `${product.name} — WYROBY`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getProductsByArtisan(product.artisanSlug).filter((p) => p.id !== product.id);

  return (
    <div className="bg-[#1C1C1E] min-h-screen">
      {/* SEO Structured Data */}
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd
        items={[
          { name: "Strona główna", url: "/" },
          { name: "Produkty", url: "/produkty" },
          { name: product.category, url: `/produkty?kategoria=${product.categorySlug}` },
          { name: product.name, url: `/produkty/${product.slug}` },
        ]}
      />

      {/* Recently Viewed tracker (client-side) */}
      <RecentlyViewedTracker product={product} />

      {/* Breadcrumb */}
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#D4C5B0]/30" style={{ fontFamily: "'Cormorant SC', serif" }}>
          <Link href="/produkty" className="hover:text-[#B8963E] transition-colors flex items-center gap-1">
            <ArrowLeft className="h-3 w-3" /> Katalog
          </Link>
          <span>/</span>
          <Link href={`/produkty?kategoria=${product.categorySlug}`} className="hover:text-[#B8963E] transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#D4C5B0]/50">{product.name}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left — Interactive Gallery */}
          <ProductGallery images={product.images} name={product.name} />

          {/* Right — Info */}
          <div className="lg:py-8">
            {product.verified && (
              <div className="flex items-center gap-2 mb-6">
                <Award className="h-4 w-4 text-[#B8963E]" strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8963E]" style={{ fontFamily: "'Cormorant SC', serif" }}>
                  Zweryfikowany twórca
                </span>
              </div>
            )}

            <Link
              href={`/rzemieslnicy/${product.artisanSlug}`}
              className="text-[10px] uppercase tracking-[0.2em] text-[#D4C5B0]/40 hover:text-[#B8963E] transition-colors block mb-3"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {product.artisan}
            </Link>

            <h1
              className="text-3xl md:text-4xl font-light text-[#D4C5B0] mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {product.name}
            </h1>

            {/* Rating badge */}
            <div className="mb-6">
              <ProductRatingBadge productSlug={product.slug} />
            </div>

            <p className="text-2xl text-[#B8963E] mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {product.price.toLocaleString("pl-PL")} <span className="text-sm">PLN</span>
            </p>
            <p className="text-[10px] text-[#D4C5B0]/25 uppercase tracking-widest mb-8">
              Darmowa dostawa od 500 PLN
            </p>

            {/* Actions */}
            <div className="flex gap-3 mb-12">
              <AddToCartButton
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  artisan: product.artisan,
                  price: product.price,
                  image: product.images[0],
                }}
              />
              <WishlistButton
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  artisan: product.artisan,
                  price: product.price,
                  image: product.images[0],
                }}
                variant="outline"
              />
              <CompareButton
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  image: product.images[0],
                  price: product.price,
                  artisan: product.artisan,
                  category: product.category,
                  materials: product.materials,
                  shipping: product.shipping,
                }}
              />
            </div>

            {/* Interactive Tabs */}
            <ProductTabs
              description={product.description}
              materials={product.materials}
              shipping={product.shipping}
            />
          </div>
        </div>

        {/* Reviews section */}
        <div className="mt-24 border-t border-[#B8963E]/10 pt-16">
          <h2
            className="text-2xl text-[#D4C5B0] mb-10"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Opinie klientów
          </h2>
          <ProductReviews productSlug={product.slug} />
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-24 border-t border-[#B8963E]/10 pt-16">
            <h2
              className="text-2xl text-[#D4C5B0] mb-10"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Więcej od {product.artisan}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p) => (
                <Link key={p.id} href={`/produkty/${p.slug}`} className="group">
                  <div className="overflow-hidden aspect-[4/5] mb-4 bg-[#141416]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.name} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                  </div>
                  <h3 className="text-sm text-[#D4C5B0] group-hover:text-white transition-colors" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {p.name}
                  </h3>
                  <p className="text-sm text-[#B8963E] mt-1">{p.price.toLocaleString("pl-PL")} PLN</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Recently Viewed */}
      <RecentlyViewed currentSlug={product.slug} />
    </div>
  );
}
