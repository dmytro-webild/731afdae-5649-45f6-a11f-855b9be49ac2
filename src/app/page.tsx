"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Haqqında",
          id: "about",
        },
        {
          name: "Kitablar",
          id: "books",
        },
        {
          name: "Fikirlər",
          id: "quotes",
        },
        {
          name: "Çıxışlar",
          id: "videos",
        },
        {
          name: "Əlaqə",
          id: "contact",
        },
      ]}
      brandName="İlqar Kamil"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "plain",
      }}
      title="İlqar Kamil"
      description="Yazıçı • Psixoloq • Esse müəllifi\nMəqsədim alovlandırmaq deyil, qığılcım yaratmaqdır."
      tag="Müasir Azərbaycan Ədəbiyyatı"
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=84ckeu",
          imageAlt: "İlqar Kamilin portreti",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=uwajdx",
          imageAlt: "İlqar Kamilin fəaliyyətindən bir kadr",
        },
        {
          imageSrc: "asset://new-hero-3",
          imageAlt: "Yaradıcı yazı mühiti",
        },
        {
          imageSrc: "asset://new-hero-4",
          imageAlt: "Psixoloji yanaşmaların vizualı",
        },
        {
          imageSrc: "asset://new-hero-5",
          imageAlt: "Ədəbi ilham mənbəyi",
        },
      ]}
      mediaAnimation="blur-reveal"
      rating={5}
      ratingText="Oxucularımızdan gələn rəylər"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Haqqında"
      description={[
        "İlqar Kamil yazıçı, psixoloq və esseist olaraq insan psixologiyasının dərinliklərini ədəbi üslubla birləşdirir.",
        "Onun yaradıcılığı sadəcə məlumatlandırmağa deyil, oxucuda yeni düşüncə qığılcımları yaratmağa xidmət edir.",
        "Həyatın mürəkkəb suallarına psixoloji və bədii yanaşmalar təqdim edir.",
      ]}
    />
  </div>

  <div id="books" data-section="books">
      <ProductCardTwo
      textboxLayout="split-description"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "İlqar Kamil",
          name: "Həzrət Eşq",
          price: "Mövcuddur",
          rating: 5,
          reviewCount: "120",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=2ikvdl",
        },
        {
          id: "2",
          brand: "İlqar Kamil",
          name: "Kostyumlu Övliya",
          price: "Mövcuddur",
          rating: 5,
          reviewCount: "98",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=kw61vt",
        },
        {
          id: "3",
          brand: "İlqar Kamil",
          name: "Polad necə bərkidi",
          price: "Mövcuddur",
          rating: 5,
          reviewCount: "85",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=jnfhp9",
        },
        {
          id: "4",
          brand: "İlqar Kamil",
          name: "Anam üçün",
          price: "Mövcuddur",
          rating: 5,
          reviewCount: "72",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=gqxc95",
        },
        {
          id: "5",
          brand: "İlqar Kamil",
          name: "Yerlə Göy arasında",
          price: "Mövcuddur",
          rating: 5,
          reviewCount: "65",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=lh1vzl",
        },
      ]}
      title="Kitablar"
      description="Müəllifin nəşr olunmuş əsərləri."
    />
  </div>

  <div id="quotes" data-section="quotes">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "q1",
          title: "İnsan haqqında",
          quote: "İnsan özünü kəşf etdikcə dünya da dəyişməyə başlayır.",
          name: "İlqar Kamil",
          role: "Müəllif",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8dhyr6",
        },
        {
          id: "q2",
          title: "Sevgi fəlsəfəsi",
          quote: "Eşq, sadəcə bir duyğu deyil, həm də bir qəbul etmə sənətidir.",
          name: "İlqar Kamil",
          role: "Müəllif",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=yffrsv",
        },
        {
          id: "q3",
          title: "Psixologiya",
          quote: "Daxili sakitlik, xarici səs-küydən uzaqlaşmaqla deyil, ona dözməyi öyrənməklə gəlir.",
          name: "İlqar Kamil",
          role: "Müəllif",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=5ne7p6",
        },
        {
          id: "q4",
          title: "Yazıçı həyatı",
          quote: "Hər bir sətir, bir insanın ömründən keçən hissələrin təzahürüdür.",
          name: "İlqar Kamil",
          role: "Müəllif",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=619948",
        },
        {
          id: "q5",
          title: "Gələcək",
          quote: "Qığılcımlarımız, bir gün alova çevriləcək.",
          name: "İlqar Kamil",
          role: "Müəllif",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=si03bk",
        },
      ]}
      title="Seçilmiş fikirlər"
      description="Yaradıcılıqdan və psixologiyadan qısa notlar."
    />
  </div>

  <div id="videos" data-section="videos">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "v1",
          title: "Psixologiya və cəmiyyət",
          content: "İlqar Kamilin cəmiyyətdəki psixoloji vəziyyətlər üzrə çıxışları...",
        },
        {
          id: "v2",
          title: "Yaradıcılıq yolunda",
          content: "Yazıçı olmaq istəyənlər üçün məsləhətlər və şəxsi təcrübələr.",
        },
        {
          id: "v3",
          title: "İnsan münasibətləri",
          content: "Münasibətlərdəki mürəkkəb məqamların psixoloji izahı.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=c06q0h"
      title="Video və çıxışlar"
      description="İlqar Kamilin müxtəlif mövzulardakı video çıxışlarını buradan izləyə bilərsiniz."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Facebook",
        "YouTube",
        "Instagram",
      ]}
      title="Sosial platformalar"
      description="Bizi sosial şəbəkələrdə izləyin."
      buttons={[
        {
          text: "Facebook",
          href: "https://www.facebook.com/ilqar.kamil",
        },
        {
          text: "YouTube",
          href: "https://www.youtube.com/user/SuperLoqman",
        },
        {
          text: "Instagram",
          href: "https://www.instagram.com/ilqar_kamill",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Əlaqə"
      title="Bizimlə əlaqə saxlayın"
      description="Suallarınız və ya iş təklifləri üçün bizə yazın."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Haqqında",
              href: "#about",
            },
            {
              label: "Kitablar",
              href: "#books",
            },
          ],
        },
        {
          items: [
            {
              label: "Çıxışlar",
              href: "#videos",
            },
            {
              label: "Əlaqə",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      logoText="İlqar Kamil"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
