import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "../../../shared/i18n/i18n.config";
import { useUpdateLanguage } from "../hooks/use-update-language";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const updateLanguage = useUpdateLanguage();

  const handleChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    updateLanguage.mutate(languageCode as "en" | "hi" | "bn");
  };

  return (
    <select
      value={i18n.language}
      onChange={(event) => handleChange(event.target.value)}
      className="rounded-md border border-border-default bg-surface-raised px-3 py-1.5 text-sm text-text-primary"
    >
      {SUPPORTED_LANGUAGES.map((language) => (
        <option key={language.code} value={language.code}>
          {language.label}
        </option>
      ))}
    </select>
  );
}
