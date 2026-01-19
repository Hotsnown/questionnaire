export const sepLinks = {
  internalisme: 'https://plato.stanford.edu/entries/reasons-internal-external/',
  externalisme: 'https://plato.stanford.edu/entries/reasons-internal-external/',
  humeanisme: 'https://plato.stanford.edu/entries/moral-motivation/',
  kantisme: 'https://plato.stanford.edu/entries/kant-moral/',
  causalisme: 'https://plato.stanford.edu/entries/action/',
  antiCausalisme: 'https://plato.stanford.edu/entries/action/',
  moralMotivation: 'https://plato.stanford.edu/entries/moral-motivation/',
  practicalReason: 'https://plato.stanford.edu/entries/practical-reason/',
  eudaimonia: 'https://plato.stanford.edu/entries/aristotle-ethics/'
};

export const getSEPLink = (key: string): string | undefined => {
  return sepLinks[key as keyof typeof sepLinks];
};
