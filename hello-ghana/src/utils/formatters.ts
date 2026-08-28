export const formatCurrency = (amountEur: number, currency: string = '€'): string => {
  return `${amountEur.toLocaleString('fr-FR')} ${currency}`;
};

export const formatDate = (dateString: string, lang: 'fr' | 'en' = 'fr'): string => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};
