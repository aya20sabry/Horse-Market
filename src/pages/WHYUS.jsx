import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SectionEyebrow from "../components/SectionEyebrow";
import { IMG, WHY_US_LEFT, WHY_US_RIGHT } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import App from "../assets/App.png";
import whyus from "../assets/whyus.png";
import Store1 from "../assets/Store1.png";
import Store2 from "../assets/Store2.png";
import logo from "../assets/logo.png";
import logo2 from "../assets/logo2.png";

import { useTranslation } from "react-i18next";

export default function WHYUS() {
  const { muted, gold } = useTheme();
  const { t } = useTranslation();

  return (
    <>
      {/* ================= WHY US ================= */}
      <section id="why" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-20">
            <p className="text-base font-almarai text-sm">{t("whyus.eyebrow")}</p>

            <div className="flex justify-center mt-3 mb-5">
              <div className="w-20 h-[2px] bg-red-600 relative">
                <span className="absolute left-1/2 -translate-x-1/2 -top-[3px] w-2 h-2 rounded-full bg-red-600"></span>
              </div>
            </div>

            <h2 className="text-3xl font-almarai lg:text-4xl font-bold text-base">
              {t("whyus.headline")}
            </h2>
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-[1fr_360px_1fr] gap-16 items-center">
            {/* LEFT */}
            <div className="space-y-10">
              {WHY_US_LEFT.map((item) => (
                <div key={item.key} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: "#8B2027",
                      boxShadow: "0 0 0 1px rgba(255,70,70,.18)",
                    }}
                  >
                    <item.icon size={17} className="text-[#111]" strokeWidth={2.4} />
                  </div>

                  <div>
                    <h3 className="font-bold text-base font-almarai text-base text-[17px] mb-1">
                      {t(`whyus.left.${item.key}.title`)}
                    </h3>

                    <p className={`text-sm text-base font-almarai leading-7 ${muted}`}>
                      {t(`whyus.left.${item.key}.desc`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CENTER IMAGE */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-[160px] bg-red-600/10 blur-3xl"></div>

                <div className="w-[300px] h-[430px] overflow-hidden rounded-[160px] relative z-10">
                  <img
                    src={whyus}
                    alt={t("whyus.imageAlt")}
                    className="w-full h-full object-cover brightness-75"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-10">
              {WHY_US_RIGHT.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-row-reverse text-base font-almarai items-center gap-4 text-right"
                >
                  <div>
                    <h3 className="font-bold font-almarai text-base text-[17px] mb-1">
                      {t(`whyus.right.${item.key}.title`)}
                    </h3>

                    <p className={`text-sm font-almarai leading-7 ${muted}`}>
                      {t(`whyus.right.${item.key}.desc`)}
                    </p>
                  </div>

                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: "#8B2027",
                      boxShadow: "0 0 0 1px rgba(255,70,70,.18)",
                    }}
                  >
                    <item.icon size={17} className="text-[#111]" strokeWidth={2.4} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= APP CTA ================= */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="relative overflow-hidden rounded-[40px] border border-red-600/20"
            style={{
              backgroundImage: `url(${App})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay — lighter now, and only darkens toward the text side so the phones stay bright */}
            <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent"></div>

            <div className="relative z-10 grid lg:grid-cols-2 items-center px-10 lg:px-16 py-14">
              {/* Phones */}
              <div className="flex justify-center ">
                <div className="relative h-[420px] w-[340px]">
                  {/* Left phone screen — replace `logo` with a real app-screenshot image when ready */}
                  <img
                    src={logo}
                    alt={t("footer.logoAlt")}
                    className="absolute object-contain  rounded-[26px] rotate-[-6deg]"
                    style={{ left: "0%", top: "20%", width: "29%", height: "62%" }}
                  />
                  {/* Right phone screen */}
                  <img
                    src={logo2}
                    alt={t("footer.logoAlt")}
                    className="absolute object-contain ms-18 rounded-[26px] rotate-[8deg]"
                    style={{ left: "41%", top: "17%", width: "29%", height: "59%" }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="text-center lg:text-right">
                <p className="text-white font-almarai mb-3">{t("whyus.appDownloadLabel")}</p>

                <h2 className="text-4xl font-almarai font-black text-white leading-[1.4] mb-6">
                  <span className="text-[#D32F2F] font-almarai">{t("whyus.appDownloadTitle")}</span>
                  <br />
                </h2>

                <h4 className="text-gray-300 font-almarai leading-8 max-w-lg ml-auto mb-8">
                  {t("whyus.appDownloadDesc")}
                </h4>

                <div className="flex justify-center lg:justify-start gap-4">
                  <img src={Store1} alt={t("whyus.googlePlayAlt")} width={90} height={90} />

                  <img src={Store2} alt={t("whyus.appStoreAlt")} width={90} height={90} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}