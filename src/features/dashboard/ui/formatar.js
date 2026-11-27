const percentual = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });

export function formatarPercentual(valor) {
  return percentual.format(valor);
}
