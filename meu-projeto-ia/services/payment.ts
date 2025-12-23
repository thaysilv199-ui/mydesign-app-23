
import { PlanType } from "../types";

/**
 * CONFIGURAÇÃO REAL DE RECEBIMENTO
 */
const CONFIG = {
  // Seu link direto do WhatsApp Business
  WHATSAPP_LINK_BASE: "https://wa.me/message/MYQ6HDG33HSJD1",
  // Sua chave PIX real
  CHAVE_PIX: "thaysilvazk870@gmail.com",
  NOME_RECEBEDOR: "Thay Silva"
};

export const createPixPayment = async (plan: PlanType, userName: string, userEmail: string) => {
  try {
    const pixCode = CONFIG.CHAVE_PIX; 
    
    // Como o link fornecido é um link de mensagem direta (wa.me/message/...), 
    // não podemos anexar o texto via URL standard (?text=) da mesma forma que um link simples de número.
    // No entanto, para facilitar, manteremos o link direto para o chat do dono.
    const whatsappUrl = CONFIG.WHATSAPP_LINK_BASE;

    // Geramos um QR Code que aponta para a sua chave
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(pixCode)}`;

    return {
      pixCode,
      qrCodeUrl,
      whatsappUrl,
      recebedor: CONFIG.NOME_RECEBEDOR
    };
  } catch (error) {
    console.error("Erro ao preparar dados de pagamento:", error);
    throw error;
  }
};
