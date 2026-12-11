import React, { createContext, useContext, useState } from 'react';
import translationsData from '../data/translations.json';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('vw_lang') || 'vi');
  const [currency, setCurrency] = useState(() => localStorage.getItem('vw_currency') || 'VND');

  const changeLang = (code) => {
    setLang(code);
    localStorage.setItem('vw_lang', code);
  };

  const changeCurrency = (code) => {
    setCurrency(code);
    localStorage.setItem('vw_currency', code);
  };

  const t = (key) => {
    const dict = translationsData.strings[lang] || translationsData.strings.vi;
    return dict[key] || translationsData.strings.vi[key] || key;
  };

  const formatPrice = (vndAmount) => {
    const cur = translationsData.currencies.find((c) => c.code === currency) || translationsData.currencies[0];
    const converted = vndAmount * cur.rate;
    if (cur.code === 'VND') {
      return `${Math.round(converted).toLocaleString('vi-VN')} ₫`;
    }
    if (cur.code === 'JPY' || cur.code === 'KRW') {
      return `${cur.symbol}${Math.round(converted).toLocaleString('en-US')}`;
    }
    return `${cur.symbol}${converted.toFixed(2)}`;
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        changeLang,
        currency,
        changeCurrency,
        languages: translationsData.languages,
        currencies: translationsData.currencies,
        t,
        formatPrice,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
