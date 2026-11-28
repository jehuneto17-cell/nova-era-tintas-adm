import { doc, FieldPath, getDoc, increment, type WriteBatch } from "firebase/firestore";
import { db } from "./firebase";
import type { PedidoItem } from "./types";

/**
 * Coloca no batch a baixa de estoque dos itens (grava junto com o pedido: tudo ou nada).
 * Tintometria (todasCores) não controla estoque, e variação que não existe mais é ignorada
 * (não cria campo novo, ex.: item de tinta guarda "Cor escolhida|Volume").
 */
export async function baixarEstoque(batch: WriteBatch, itens: PedidoItem[]): Promise<void> {
  const produtos = await Promise.all(itens.map((it) => getDoc(doc(db, "produtos", it.produtoId))));
  itens.forEach((it, n) => {
    const p = produtos[n].data();
    if (!p || p.todasCores || !p.variacoes?.[it.variacao]) return;
    batch.update(produtos[n].ref, new FieldPath("variacoes", it.variacao, "estoque"), increment(-it.qtd));
  });
}
