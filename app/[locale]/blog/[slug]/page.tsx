import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaRow } from "@/components/CtaRow";
import { StickyCta } from "@/components/ConversionSections";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { blogPath, blogPosts, getBlogAlternatePosts, getBlogPost, type BlogPost } from "@/data/blog";
import { restaurantJsonLd } from "@/lib/seo";
import { Locale, localizedPath, site } from "@/lib/site";

type PageParams = {
  locale: string;
  slug: string;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    locale: post.locale,
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const post = getBlogPost(locale, slug);
  if (!post) return {};
  const alternatePosts = getBlogAlternatePosts(post);

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    metadataBase: new URL(site.baseUrl),
    authors: [{ name: site.name, url: `${site.baseUrl}${localizedPath(locale, "about")}` }],
    category: post.eyebrow,
    alternates: {
      canonical: `${site.baseUrl}${blogPath(locale, post.slug)}`,
      ...(alternatePosts.length
        ? {
            languages: {
              ...Object.fromEntries(alternatePosts.map((alternatePost) => [alternatePost.locale, `${site.baseUrl}${blogPath(alternatePost.locale, alternatePost.slug)}`])),
              "x-default": `${site.baseUrl}${blogPath((alternatePosts.find((alternatePost) => alternatePost.locale === site.defaultLocale) ?? post).locale, (alternatePosts.find((alternatePost) => alternatePost.locale === site.defaultLocale) ?? post).slug)}`
            }
          }
        : {})
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${site.baseUrl}${blogPath(locale, post.slug)}`,
      siteName: site.name,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modifiedDate ?? post.date,
      images: [
        {
          url: `${site.baseUrl}${post.image}`,
          width: 1200,
          height: 900,
          alt: post.imageAlt
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`${site.baseUrl}${post.image}`]
    }
  };
}

export default async function BlogPostPage({ params }: { params: Promise<PageParams> }) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const post = getBlogPost(locale, slug);
  if (!site.locales.includes(locale) || !post) notFound();

  const postUrl = `${site.baseUrl}${blogPath(locale, post.slug)}`;
  const imageUrl = `${site.baseUrl}${post.image}`;
  const articleImages = Array.from(
    new Set([imageUrl, ...(post.gallery ?? []).map((image) => `${site.baseUrl}${image.src}`)])
  );
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#blogposting`,
    headline: post.title,
    description: post.description,
    image: articleImages,
    datePublished: post.date,
    dateModified: post.modifiedDate ?? post.date,
    inLanguage: locale,
    articleSection: post.eyebrow,
    isPartOf: {
      "@type": "Blog",
      "@id": `${site.baseUrl}${blogPath(locale)}#blog`,
      name: `${site.name} Blog`,
      url: `${site.baseUrl}${blogPath(locale)}`
    },
    author: {
      "@type": "Organization",
      name: site.name,
      url: `${site.baseUrl}${localizedPath(locale, "about")}`
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.baseUrl}/images/doya-header-logo.jpg`
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl
    },
    keywords: post.keywords.join(", "),
    about: post.keywords.map((keyword) => ({ "@type": "Thing", name: keyword }))
  };

  return (
    <>
      <JsonLd data={restaurantJsonLd(locale)} />
      <JsonLd data={articleJsonLd} />
      {post.faq?.length ? <JsonLd data={blogPostFaqJsonLd(post)} /> : null}
      <JsonLd data={blogPostBreadcrumbJsonLd(locale, post)} />
      <Header locale={locale} slug="about" activeSection="blog" />
      <main>
        <article>
          <section className="noise bg-cream">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:py-20 lg:grid-cols-[1fr_0.82fr] lg:items-center">
              <div>
                <p className="text-sm font-black uppercase tracking-wide text-chili">{post.eyebrow}</p>
                <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight text-ink md:text-6xl">{post.title}</h1>
                <p className="mt-5 max-w-3xl text-base leading-7 text-ink/70">{post.description}</p>
                <p className="mt-4 text-sm font-bold text-ink/50">
                  {post.date} · {post.readTime}
                </p>
                <div className="mt-7">
                  <CtaRow locale={locale} />
                </div>
              </div>
              <div className="relative min-h-[260px] overflow-hidden rounded-lg border border-ink/10 bg-soy shadow-sm md:min-h-[380px]">
                <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
              </div>
            </div>
          </section>

          <section className="bg-bone">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="rounded-lg border border-ink/10 bg-white p-6 md:p-8">
                <p className="text-lg leading-8 text-ink/75">{post.intro}</p>
                <div className="mt-8 space-y-8">
                  {post.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-2xl font-black text-ink">{section.heading}</h2>
                      <p className="mt-3 leading-7 text-ink/70">{section.body}</p>
                    </section>
                  ))}
                </div>
                {post.gallery?.length ? (
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {post.gallery.map((image) => (
                      <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink/10 bg-soy">
                        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                ) : null}
                <div className="mt-8 rounded-md bg-cream p-5">
                  <p className="text-base font-black text-ink">{post.cta}</p>
                </div>
                {post.faq?.length ? <BlogFaqSection post={post} /> : null}
                {post.relatedLinks?.length ? (
                  <nav aria-label={post.cta} className="mt-6 flex flex-wrap gap-3">
                    {post.relatedLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="rounded-md border border-ink/20 px-4 py-3 font-bold text-chili hover:underline">
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                ) : null}
                <RelatedBlogLinks locale={locale} slug={post.slug} />
              </div>

              <aside className="h-fit rounded-lg border border-ink/10 bg-soy p-5 text-cream">
                <p className="text-sm font-black uppercase tracking-wide text-brass">Search Keywords</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.keywords.map((keyword) => (
                    <span key={keyword} className="rounded-full border border-cream/15 px-3 py-1 text-xs font-bold text-cream/80">
                      {keyword}
                    </span>
                  ))}
                </div>
                <Link href={blogPath(locale)} className="mt-6 inline-block rounded-md bg-chili px-4 py-3 text-sm font-black text-white">
                  Blog
                </Link>
              </aside>
            </div>
          </section>
        </article>
      </main>
      <Footer locale={locale} />
      <StickyCta locale={locale} />
    </>
  );
}

function blogPostBreadcrumbJsonLd(locale: Locale, post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${site.baseUrl}${localizedPath(locale)}`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${site.baseUrl}${blogPath(locale)}`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${site.baseUrl}${blogPath(locale, post.slug)}`
      }
    ]
  };
}

function blogPostFaqJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (post.faq ?? []).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

function BlogFaqSection({ post }: { post: BlogPost }) {
  if (!post.faq?.length) return null;

  return (
    <section className="mt-8">
      <h2 className="text-3xl font-black text-ink">FAQ</h2>
      <div className="mt-4 space-y-3">
        {post.faq.map((faq) => (
          <details key={faq.question} className="rounded-lg border border-ink/10 bg-bone p-5">
            <summary className="cursor-pointer text-lg font-black text-ink">{faq.question}</summary>
            <p className="mt-3 leading-7 text-ink/70">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function RelatedBlogLinks({ locale, slug }: { locale: Locale; slug: string }) {
  const isBlackBeanPost = slug.includes("mi-tuong-den") || slug.includes("jajangmyeon") || slug.includes("korean-black-bean-noodles");
  const isChampongPost = /champong|jjambbong|jjamppong|korean-noodles|ben-thanh|bui-vien|hangover/.test(slug);
  const isColdNoodlePost = /cold-noodles|mi-lanh|cold-noodle|leng-mian|korean-cold-noodles|reimen/.test(slug);
  if (!isBlackBeanPost && !isChampongPost && !isColdNoodlePost) return null;

  const labelMap: Record<Locale, string[]> = {
    vi: ["Mì tương đen Hàn Quốc Quận 1", "Món jajangmyeon", "Tangsuyuk ăn cùng mì tương đen", "Xem toàn bộ menu", "Địa chỉ DOYA", "Đọc tiếp"],
    ko: ["호치민 1군 짜장면 안내", "짜장면 메뉴 상세", "짜장면과 탕수육 조합", "전체 메뉴 보기", "도야 위치/연락처", "관련 페이지"],
    en: ["Korean black bean noodles in District 1", "Jajangmyeon menu detail", "Tangsuyuk with jajangmyeon", "View full menu", "DOYA location", "Related pages"],
    zh: ["第1郡韩式炸酱面", "Jajangmyeon 菜单详情", "糖醋肉搭配炸酱面", "查看完整菜单", "DOYA 位置", "相关页面"],
    ja: ["1区のジャージャー麺", "Jajangmyeon メニュー詳細", "タンスユクとジャージャー麺", "全メニューを見る", "DOYA の場所", "関連ページ"]
  };
  const champongLabelMap: Record<Locale, string[]> = {
    vi: ["Champong cay o Quan 1", "Mon seafood jjambbong", "Mi Han gan Ben Thanh", "Mon Han gan Bui Vien", "Dia chi DOYA", "Trang lien quan"],
    ko: ["호치민 1군 짬뽕 가이드", "해물짬뽕 메뉴", "벤탄 근처 한식면", "부이비엔 근처 한식당", "도야 위치", "관련 페이지"],
    en: ["Best champong in District 1", "Seafood jjambbong menu detail", "Korean noodles near Ben Thanh", "Korean food near Bui Vien", "DOYA location", "Related pages"],
    zh: ["第1郡 Champong 指南", "海鲜辣汤面菜单", "滨城市场附近韩式面", "Bui Vien 附近韩国餐厅", "DOYA 位置", "相关页面"],
    ja: ["1区チャンポンガイド", "海鮮jjambbongメニュー", "ベンタイン近く韓国麺", "ブイビエン近く韓国料理", "DOYAの場所", "関連ページ"]
  };
  const coldNoodleLabelMap: Record<Locale, string[]> = {
    vi: ["Thực đơn DOYA", "Mì Hàn gần Bến Thành", "Món Hàn gần Bùi Viện", "Đặt bàn / giao hàng", "Địa chỉ DOYA", "Trang liên quan"],
    ko: ["도야 전체 메뉴", "벤탄 근처 한식면", "부이비엔 근처 한식당", "예약/배달 안내", "도야 위치", "관련 페이지"],
    en: ["View DOYA menu", "Korean noodles near Ben Thanh", "Korean food near Bui Vien", "Reservation / delivery", "DOYA location", "Related pages"],
    zh: ["查看 DOYA 菜单", "滨城市场附近韩式面", "Bui Vien 附近韩国餐厅", "预订 / 外卖", "DOYA 地址", "相关页面"],
    ja: ["DOYA メニュー", "ベンタイン近くの韓国麺", "ブイビエン近くの韓国料理", "予約 / デリバリー", "DOYA の場所", "関連ページ"]
  };
  const labels = isColdNoodlePost ? coldNoodleLabelMap[locale] : isChampongPost && !isBlackBeanPost ? champongLabelMap[locale] : labelMap[locale];

  const links =
    isColdNoodlePost
      ? [
          { label: labels[0], href: `/${locale}/menu` },
          { label: labels[1], href: localizedPath(locale, "korean-noodles-near-ben-thanh-market") },
          { label: labels[2], href: localizedPath(locale, "korean-restaurant-near-bui-vien-walking-street") },
          { label: labels[3], href: localizedPath(locale, "korean-food-delivery-ho-chi-minh") },
          { label: labels[4], href: localizedPath(locale, "location-contact") }
        ]
      : isChampongPost && !isBlackBeanPost
        ? [
            { label: labels[0], href: localizedPath(locale, "best-champong-district-1-ho-chi-minh") },
            { label: labels[1], href: `/${locale}/menu/seafood-jjambbong-champong` },
          { label: labels[2], href: localizedPath(locale, "korean-noodles-near-ben-thanh-market") },
          { label: labels[3], href: localizedPath(locale, "korean-restaurant-near-bui-vien-walking-street") },
          { label: labels[4], href: localizedPath(locale, "location-contact") }
        ]
      : [
          { label: labels[0], href: localizedPath(locale, "mi-tuong-den-han-quoc-quan-1") },
          { label: labels[1], href: `/${locale}/menu/jajangmyeon-mi-tuong-den` },
          { label: labels[2], href: `/${locale}/menu/tangsuyuk-korean-sweet-sour-pork` },
          { label: labels[3], href: `/${locale}/menu` },
          { label: labels[4], href: localizedPath(locale, "location-contact") }
        ];

  return (
    <div className="mt-6 rounded-md border border-ink/10 bg-bone p-5">
      <p className="text-sm font-black uppercase tracking-wide text-chili">{labels[5]}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-black text-ink/75 hover:border-chili hover:text-chili">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
