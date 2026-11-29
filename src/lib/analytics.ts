declare function gtag(...args: unknown[]): void;

function track(event: string, params?: Record<string, unknown>) {
  if (typeof gtag === "undefined") return;
  gtag("event", event, params);
}

export const analytics = {
  whatsappClick: (source: string) =>
    track("whatsapp_click", { source }),

  addToCart: (plantName: string, price: number) =>
    track("add_to_cart", {
      currency: "PEN",
      value: price,
      items: [{ item_name: plantName, price }],
    }),

  beginCheckout: (total: number, itemCount: number) =>
    track("begin_checkout", { currency: "PEN", value: total, items: itemCount }),

  viewProduct: (plantName: string) =>
    track("view_item", { items: [{ item_name: plantName }] }),
};
