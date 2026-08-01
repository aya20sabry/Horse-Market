import { Send } from "lucide-react";
import { IMG } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import form from "../assets/form.png";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { muted } = useTheme();
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t("contact.successAlert"));
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-[30px] border border-[#616161] overflow-hidden ">
          <div className="grid lg:grid-cols-2">
            {/* IMAGE */}
            <div className="p-6">
              <img
                src={form}
                alt={t("contact.imageAlt")}
                className="w-full h-[500px] rounded-3xl object-cover"
              />
            </div>

            {/* FORM */}
            <div className="p-10 flex flex-col justify-between">
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-2 gap-10">
                  <div>
                    <label className="text-base font-almarai text-sm font-bold">
                      {t("contact.firstName")}
                    </label>

                    <input
                      placeholder={t("contact.firstNamePlaceholder")}
                      className="w-full font-almarai bg-transparent border-b border-[#353535] py-3 text-sm outline-none mt-2"
                    />
                  </div>

                  <div>
                    <label className="text-base font-almarai text-sm font-bold">
                      {t("contact.lastName")}
                    </label>

                    <input
                      placeholder={t("contact.lastNamePlaceholder")}
                      className="w-full font-almarai bg-transparent border-b border-[#353535] py-3 text-sm outline-none mt-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-10">
                  <div>
                    <label className="text-base font-almarai text-sm font-bold">
                      {t("contact.email")}
                    </label>

                    <input
                      placeholder={t("contact.emailPlaceholder")}
                      className="w-full font-almarai bg-transparent border-b border-[#353535] py-3 text-sm outline-none mt-2"
                    />
                  </div>

                  <div>
                    <label className="text-base font-almarai text-sm font-bold">
                      {t("contact.phone")}
                    </label>

                    <input
                      placeholder={t("contact.phonePlaceholder")}
                      className="w-full font-almarai bg-transparent border-b border-[#353535] py-3 text-sm outline-none mt-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-base font-almarai text-sm font-bold">{t("contact.message")}</label>

                  <textarea
                    rows={5}
                    placeholder={t("contact.messagePlaceholder")}
                    className="w-full bg-transparent font-almarai border-b border-[#353535] py-3 resize-none outline-none mt-2"
                  />
                </div>
              </form>

              {/* Bottom */}
              <div className="mt-12 flex justify-end">
                <div className="relative">
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    className="bg-[#616161] font-almarai hover:bg-[#616161] mb-10 transition px-10 mx-11 py-3 rounded text-white text-sm font-bold"
                  >
                    {t("contact.send")}
                  </button>

                  <Send size={28} className="absolute -right-10 top-17 text-[#616161] rotate-[25deg]" />

                  <svg className="mt-3 -mr-4" width="220" height="70" viewBox="0 0 220 70" fill="none">
                    <path
                      d="M210 10 C180 35 145 55 105 45 C70 35 35 20 5 55"
                      stroke="#666"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}