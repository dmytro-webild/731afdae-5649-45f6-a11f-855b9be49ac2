"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import ButtonIconArrow from '@/components/button/ButtonIconArrow';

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
        { name: "Qapı Psixologiya Mərkəzi", id: "qapi-psixologiya" },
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

  <div id="qapi-psixologiya" data-section="qapi-psixologiya">
      <FeatureCardTwelve
        title="Qapı Psixologiya Mərkəzi"
        description="İlqar Kamil pasiyentlərini Qapı Psixologiya Mərkəzində qəbul edir."
        textboxLayout="default"
        animationType="slide-up"
        useInvertedBackground={true}
        features={[
            { id: "phone", label: "Telefon", title: "+994515362736", items: [] },
            { id: "address", label: "Ünvan", title: "Xətai m/s Afiyəddin Cəlilov küçəsi 26, Blok 3, Mərtəbə 4, Ofis 104", items: [] },
            { id: "instagram", label: "Instagram", title: "Qapı Psixologiya", items: [], buttons: [{ text: "Instagram profili", href: "https://www.instagram.com/qapi_psixologiyamerkezi/" }] }
        ]}
        buttons={[{ text: "Əlaqə saxla", href: "tel:+994515362736" }]}
      />
  </div>

  <div id="social" data-section="social">
      <div className="py-24 px-6 text-center">
        <h2 className="text-6xl font-extrabold mb-4">Sosial platformalar</h2>
        <p className="text-lg mb-12 opacity-80">Bizi sosial şəbəkələrdə izləyin.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://www.facebook.com/ilqar.kamil" className="px-8 py-3 bg-white text-black font-semibold rounded-full shadow hover:opacity-90 transition-opacity">Facebook</a>
          <a href="https://www.instagram.com/ilqar_kamill/" className="px-8 py-3 bg-white text-black font-semibold rounded-full shadow hover:opacity-90 transition-opacity">Instagram</a>
          <a href="https://www.youtube.com/@ilqarkamil" className="px-8 py-3 bg-white text-black font-semibold rounded-full shadow hover:opacity-90 transition-opacity">YouTube</a>
        </div>
      </div>
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        { items: [{ label: "Haqqında", href: "#about" }, { label: "Kitablar", href: "#books" }] },
        { items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms", href: "#" }] }
      ]}
      logoText="İlqar Kamil"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}