const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** R$ 85 · R$ 1.250 (sem centavos quando inteiro) */
export const formatPrice = (value: number) => brl.format(value).replace(/[\u00a0\u202f]/g, ' ');
