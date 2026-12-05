declare function gtag(...args: unknown[]): void;

function track(event: string, params?: Record<string, unknown>) {
  if (typeof gtag === "undefined") return;
  gtag("event", event, params);
}

export const analytics = {
  whatsappClick: (ubicacion: string, planta?: string) =>
    track("clic_whatsapp", {
      page_path: typeof window !== "undefined" ? window.location.pathname : "",
      ubicacion,
      ...(planta ? { planta } : {}),
    }),

  addToCart: (plantName: string, price: number) =>
    track("add_to_cart", {
      currency: "PEN",
      value: price,
      items: [{ item_name: plantName, price }],
    }),

  viewProduct: (plantName: string) =>
    track("view_item", { items: [{ item_name: plantName }] }),
};
