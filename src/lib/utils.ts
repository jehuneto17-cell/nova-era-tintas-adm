import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

const CORES_CORINGA = new Set(["__todas__", "__item__"]);

export function rotuloVariacao(v: { cor: string; volume: string }): string {
  return CORES_CORINGA.has(v.cor) ? v.volume : `${v.cor} · ${v.volume}`;
}

/** Variação salva no pedido ("Cor|Volume" ou já rotulada pelo painel) no formato de leitura. */
export function rotuloChave(chave: string): string {
  const [cor, volume] = chave.split("|");
  return volume === undefined ? chave : rotuloVariacao({ cor, volume });
}

export function formatBRL(value: number): string {
  return "R$ " + value.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d)(?=,))/g, ".");
}

export function parseBRLInput(text: string): number {
  const normalized = text.replace(/\./g, "").replace(",", ".");
  const value = parseFloat(normalized);
  return Number.isNaN(value) ? 0 : value;
}

export function isValidEmail(email: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

export function isValidHexColor(hex: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(hex);
}

export function isValidCNPJ(cnpj: string): boolean {
  const digits = cnpj.replace(/\D/g, "");
  return digits.length === 14;
}

export function formatCNPJ(digits: string): string {
  const d = digits.replace(/\D/g, "").slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

export function whatsappLink(telefone: string, mensagem?: string): string {
  const digitsRaw = telefone.replace(/\D/g, "");
  const digits = digitsRaw.startsWith("55") ? digitsRaw : `55${digitsRaw}`;
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : "";
  return `https://wa.me/${digits}${texto}`;
}

export interface DadosMensagemPedido {
  nome: string;
  itens: string;
  total: string;
  pedido: string;
  link?: string;
}

// ponytail: {link} só é trocado quando `dados.link` vem preenchido (domínio real
// no ar). Sem isso, a chave {link} é removida do texto em vez de virar URL quebrada.
export function montarMensagemPedido(template: string, dados: DadosMensagemPedido): string {
  return template
    .replaceAll("{nome}", dados.nome)
    .replaceAll("{itens}", dados.itens)
    .replaceAll("{total}", dados.total)
    .replaceAll("{pedido}", dados.pedido)
    .replaceAll("{link}", dados.link ?? "")
    .replace(/[ \t]*\n{3,}/g, "\n\n")
    .trim();
}

export function relativeTimeFromNow(date: Date, now: Date = new Date()): string {
  const diffMs = now.getTime() - date.getTime();
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `há ${hours} hora${hours === 1 ? "" : "s"}`;
  const days = Math.round(hours / 24);
  return `há ${days} dia${days === 1 ? "" : "s"}`;
}
