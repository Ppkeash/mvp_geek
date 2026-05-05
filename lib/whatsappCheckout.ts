/**
 * WhatsApp Order Generator — FR-1.4 (Algoritmo 1)
 * Generates the formatted order string and opens wa.me link.
 */
import { CartItem } from "../store/cartStore";
import { tenantConfig } from "./tenant.config";
import { formatPrice } from "../data/mockProducts";

export type CheckoutFormData = {
  nombre: string;
  ciudad: string;
  nota?: string;
};

/**
 * Validates the checkout form data.
 */
export function validateCheckoutForm(data: CheckoutFormData): string | null {
  if (!data.nombre || data.nombre.trim().length < 3) {
    return "El nombre debe tener al menos 3 caracteres.";
  }
  if (!data.ciudad || data.ciudad.trim().length < 2) {
    return "La ciudad es requerida.";
  }
  return null;
}

/**
 * Generates the formatted WhatsApp order message per FR-1.4.
 */
export function generateOrderMessage(
  items: CartItem[],
  formData: CheckoutFormData
): string {
  const total = items.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  const productLines = items
    .map(
      (item) =>
        `• ${item.cantidad}x ${item.nombre} - Talla ${item.talla} → ${formatPrice(item.precio)}`
    )
    .join("\n");

  const message = `🛒 *Nuevo Pedido - ${tenantConfig.storeName}*
─────────────────────
👤 Cliente: ${formData.nombre.trim()}
📍 Ciudad: ${formData.ciudad.trim()}${formData.nota ? `\n📝 Nota: ${formData.nota.trim()}` : ""}

🧾 Productos:
${productLines}
─────────────────────
💰 Total: ${formatPrice(total)}
${tenantConfig.shippingNote}

⚡ Vengo desde la web: ${tenantConfig.storefrontUrl}`;

  return message;
}

/**
 * Opens WhatsApp with the pre-filled order message.
 */
export function openWhatsAppOrder(
  items: CartItem[],
  formData: CheckoutFormData
): void {
  const message = generateOrderMessage(items, formData);
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${tenantConfig.whatsappNumber}?text=${encodedMessage}`;

  // Open in new tab
  window.open(whatsappUrl, "_blank");
}
