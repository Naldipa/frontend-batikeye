// src/pages/About.jsx
import {
  FaUsers,
  FaGlobe,
  FaHeart,
  FaArrowRight,
  FaQuoteLeft,
  FaGraduationCap,
  FaHandHoldingHeart,
  FaSchool,
  FaLeaf,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-batik-brown/5 to-batik-gold/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-batik-brown mb-4">
            {t("about.title")}
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            {t("about.hero")}
          </p>
        </div>
        {/* Dekorasi */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-batik-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      </section>

      {/* Latar Belakang */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-batik-brown mb-4">
              {t("about.backgroundTitle")}
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4 text-justify">
              {t("about.background1")}
            </p>
            <p className="text-gray-700 leading-relaxed text-justify">
              {t("about.background2")}
            </p>
          </div>
          <div className="bg-batik-cream rounded-xl p-6 shadow-md text-center">
            <FaQuoteLeft className="text-batik-gold text-4xl mx-auto mb-3" />
            <p className="italic text-gray-700">
              &quot;{t("about.quote")}&quot;
            </p>
            {/* Bisa ditambahkan gambar placeholder */}
          </div>
        </div>
      </section>

      {/* Sejarah Singkat Batik */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="/images/sejarah-batik.jpg"
                alt={t("about.historyImageAlt")}
                className="rounded-xl shadow-lg w-full object-cover"
                onError={(e) =>
                  (e.target.src =
                    `https://placehold.co/600x400/5D4037/FFFFFF?text=${encodeURIComponent(
                      t("about.historyImageAlt"),
                    )}`)
                }
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-batik-brown mb-4">
                {t("about.historyTitle")}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                {t("about.history1")}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {t("about.history2")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofi Motif */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-2xl md:text-3xl font-semibold text-batik-brown text-center mb-10">
          {t("about.philosophyTitle")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-batik-gold/20 rounded-full flex items-center justify-center mb-4">
              <FaLeaf className="text-batik-gold text-xl" />
            </div>
            <h3 className="font-bold text-batik-brown text-lg mb-2">Parang</h3>
            <p className="text-gray-600 text-sm">
              {t("about.parangMeaning")}
            </p>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-batik-gold/20 rounded-full flex items-center justify-center mb-4">
              <FaLeaf className="text-batik-gold text-xl" />
            </div>
            <h3 className="font-bold text-batik-brown text-lg mb-2">Kawung</h3>
            <p className="text-gray-600 text-sm">
              {t("about.kawungMeaning")}
            </p>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-batik-gold/20 rounded-full flex items-center justify-center mb-4">
              <FaLeaf className="text-batik-gold text-xl" />
            </div>
            <h3 className="font-bold text-batik-brown text-lg mb-2">
              Mega Mendung
            </h3>
            <p className="text-gray-600 text-sm">
              {t("about.megaMendungMeaning")}
            </p>
          </div>
        </div>
        <p className="text-center text-gray-600 mt-8">
          {t("about.philosophyClosing")}
        </p>
      </section>

      {/* Yayasan Maleo */}
      <section className="bg-gradient-to-b from-white to-batik-cream/30 py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-batik-gold/10 rounded-full px-4 py-1 mb-4">
            <p className="text-batik-gold text-sm font-semibold">
              {t("about.partnerBadge")}
            </p>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-batik-brown mb-4">
            {t("about.partnerTitle")}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
            {t("about.partner1")}
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-sm">
            {t("about.partner2")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-batik-gold/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaGraduationCap className="text-2xl text-batik-gold" />
              </div>
              <h3 className="font-semibold text-batik-brown mb-1">
                {t("about.freeEducation")}
              </h3>
              <p className="text-xs text-gray-500">
                {t("about.freeEducationDesc")}
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-batik-gold/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaHandHoldingHeart className="text-2xl text-batik-gold" />
              </div>
              <h3 className="font-semibold text-batik-brown mb-1">
                {t("about.youth")}
              </h3>
              <p className="text-xs text-gray-500">{t("about.youthDesc")}</p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-batik-gold/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaSchool className="text-2xl text-batik-gold" />
              </div>
              <h3 className="font-semibold text-batik-brown mb-1">
                {t("about.sustainableProgram")}
              </h3>
              <p className="text-xs text-gray-500">
                {t("about.sustainableProgramDesc")}
              </p>
            </div>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 bg-batik-gold text-white px-6 py-3 rounded-full font-semibold hover:bg-batik-brown transition shadow-md"
          >
            {t("about.exploreCollection")} <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
