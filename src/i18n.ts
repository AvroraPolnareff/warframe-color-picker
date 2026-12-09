import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import en from "locales/en/translation.json";
import ru from "locales/ru/translation.json";
import zh_CN from "locales/zh_CN/translation.json";
import uk_UA from "locales/uk_UA/translation.json";


const resources = {
  en: {translation: en},
  ru: {translation: ru},
  zh_CN: {translation: zh_CN},
  uk_UA: {translation: uk_UA}
}

i18n.use(initReactI18next)
  .init({
    defaultNS: "translation",
    ns: "translation",
    resources,
    interpolation: {
      escapeValue: false,
    }
  }).catch(e => console.log(e))

export default i18n;
