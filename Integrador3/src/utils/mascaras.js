// Utilitários de máscara e validação usados pelos formulários e telas.

export const apenasDigitos = (v) => String(v ?? "").replace(/\D/g, "");

function aplicar(valor, padrao) {
  const d = apenasDigitos(valor);
  let i = 0;
  let saida = "";
  for (const ch of padrao) {
    if (i >= d.length) break;
    saida += ch === "#" ? d[i++] : ch;
  }
  return saida;
}

export const mascaraCPF = (v) => aplicar(v, "###.###.###-##");
export const mascaraCNPJ = (v) => aplicar(v, "##.###.###/####-##");
export const mascaraCEP = (v) => aplicar(v, "#####-###");
export const mascaraDDD = (v) => apenasDigitos(v).slice(0, 2);
export const mascaraTelefone = (v) =>
  apenasDigitos(v).length > 8 ? aplicar(v, "#####-####") : aplicar(v, "####-####");

export function validarCPF(cpf) {
  const c = apenasDigitos(cpf);
  if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
  for (const t of [9, 10]) {
    let soma = 0;
    for (let i = 0; i < t; i++) soma += Number(c[i]) * (t + 1 - i);
    const dv = ((soma * 10) % 11) % 10;
    if (dv !== Number(c[t])) return false;
  }
  return true;
}

export function validarCNPJ(cnpj) {
  const c = apenasDigitos(cnpj);
  if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
  for (const t of [12, 13]) {
    const pesos = t === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const soma = pesos.reduce((acc, p, i) => acc + Number(c[i]) * p, 0);
    const resto = soma % 11;
    const dv = resto < 2 ? 0 : 11 - resto;
    if (dv !== Number(c[t])) return false;
  }
  return true;
}

export const UFS = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA",
  "PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
];

const REGIOES = {
  Norte: ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
  Nordeste: ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
  "Centro-Oeste": ["DF", "GO", "MT", "MS"],
  Sudeste: ["ES", "MG", "RJ", "SP"],
  Sul: ["PR", "RS", "SC"],
};

export function regiaoPorUF(uf) {
  const u = String(uf ?? "").toUpperCase();
  return Object.entries(REGIOES).find(([, ufs]) => ufs.includes(u))?.[0] ?? "";
}

export const semAcento = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
