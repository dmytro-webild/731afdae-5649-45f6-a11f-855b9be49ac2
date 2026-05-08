"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';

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
        { name: "Haqqında", id: "about" },
        { name: "Kitablar", id: "books" },
        { name: "Fikirlər", id: "quotes" },
        { name: "Çıxışlar", id: "videos" },
        { name: "Əlaqə", id: "contact" },
      ]}
      brandName="İlqar Kamil"
    />
  </div>

  <div id="hero" data-section="hero">
    <HeroSplitTestimonial
      title="Məqsədim alovlandırmaq deyil, qığılcım yaratmaqdır."
      description=" "
      background={{ variant: 'plain' }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DSIXRLvoatWnzKefSFGO3vx7wG/uploaded-1778271478757-q1tgttqg.jpg"
      imageAlt="İlqar Kamil"
      testimonials={[]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Haqqında"
      description={[
        "İlqar Kamil yazıçı, psixoloq və esseist olaraq insan psixologiyasının dərinliklərini ədəbi üslubla birləşdirir.",        "Onun yaradıcılığı sadəcə məlumatlandırmağa deyil, oxucuda yeni düşüncə qığılcımları yaratmağa xidmət edir.",        "Həyatın mürəkkəb suallarına psixoloji və bədii yanaşmalar təqdim edir."
      ]}
    />
  </div>

  <div id="books" data-section="books">
      <div className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold mb-12">Kitablar</h2>
          <div className="flex flex-row overflow-x-auto gap-8 pb-8 no-scrollbar">
            {[ 
              { img: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DSIXRLvoatWnzKefSFGO3vx7wG/uploaded-1778271641705-bbkl0z2t.jpg", title: "Həzrət Eşq", href: "https://parlaqimzalar.az/book/hezret-eshq" },
              { img: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DSIXRLvoatWnzKefSFGO3vx7wG/uploaded-1778271737804-hspu7ncm.jpg", title: "Kostyumlu Övliya", href: "https://parlaqimzalar.az/book/kostyumlu-ovliya" },
              { img: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DSIXRLvoatWnzKefSFGO3vx7wG/uploaded-1778271823316-2v3g1cmx.jpg", title: "Polad necə bərkidi", href: "https://parlaqimzalar.az/book/polad-nece-berkidi" },
              { img: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DSIXRLvoatWnzKefSFGO3vx7wG/uploaded-1778271936899-w12sow31.jpg", title: "Anam üçün", href: "https://parlaqimzalar.az/book/anam-uchun" }
            ].map((book) => (
              <div key={book.title} className="flex-none w-64 flex flex-col gap-4">
                <img src={book.img} alt={book.title} className="w-full aspect-[2/3] object-cover rounded-2xl shadow-lg" />
                <h3 className="text-lg font-bold">{book.title}</h3>
                <a href={book.href} className="inline-flex justify-center items-center px-6 py-3 rounded-2xl text-white font-semibold transition-all duration-300 bg-[#2e2521] hover:bg-[#1a1513] shadow-md">
                    Kitabı al
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
  </div>

  <div id="quotes" data-section="quotes">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "q1", title: "İnsan haqqında", quote: "İnsan özünü kəşf etdikcə dünya da dəyişməyə başlayır.", name: "İlqar Kamil", role: "Müəllif", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8dhyr6" },
        { id: "q2", title: "Sevgi fəlsəfəsi", quote: "Eşq, sadəcə bir duyğu deyil, həm də bir qəbul etmə sənətidir.", name: "İlqar Kamil", role: "Müəllif", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=yffrsv" },
        { id: "q3", title: "Psixologiya", quote: "Daxili sakitlik, xarici səs-küydən uzaqlaşmaqla deyil, ona dözməyi öyrənməklə gəlir.", name: "İlqar Kamil", role: "Müəllif", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=5ne7p6" },
        { id: "q4", title: "Yazıçı həyatı", quote: "Hər bir sətir, bir insanın ömründən keçən hissələrin təzahürüdür.", name: "İlqar Kamil", role: "Müəllif", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=619948" },
        { id: "q5", title: "Gələcək", quote: "Qığılcımlarımız, bir gün alova çevriləcək.", name: "İlqar Kamil", role: "Müəllif", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=si03bk" }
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
        { id: "v1", title: "Psixologiya və cəmiyyət", content: "İlqar Kamilin cəmiyyətdəki psixoloji vəziyyətlər üzrə çıxışları..." },
        { id: "v2", title: "Yaradıcılıq yolunda", content: "Yazıçı olmaq istəyənlər üçün məsləhətlər və şəxsi təcrübələr." },
        { id: "v3", title: "İnsan münasibətləri", content: "Münasibətlərdəki mürəkkəb məqamların psixoloji izahı." }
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
      names={["Facebook", "YouTube", "Instagram"]}
      title="Sosial platformalar"
      description="Bizi sosial şəbəkələrdə izləyin."
      buttons={[
        { text: "Facebook", href: "https://www.facebook.com/ilqar.kamil" },
        { text: "YouTube", href: "https://www.youtube.com/user/SuperLoqman" },
        { text: "Instagram", href: "https://www.instagram.com/ilqar_kamill" }
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "plain" }}
      tag="Əlaqə"
      title="Bizimlə əlaqə saxlayın"
      description="Suallarınız və ya iş təklifləri üçün bizə yazın."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        { items: [{ label: "Haqqında", href: "#about" }, { label: "Kitablar", href: "#books" }] },
        { items: [{ label: "Çıxışlar", href: "#videos" }, { label: "Əlaqə", href: "#contact" }] },
        { items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms", href: "#" }] }
      ]}
      logoText="İlqar Kamil"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}