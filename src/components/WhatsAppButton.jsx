const WHATSAPP_NUMBER = "919962099096";

function WhatsAppButton() {
  const message = "Hi, I'd like to know more about Mokshaa Yoga.";

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mokshaa Yoga on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-mokshaa-green shadow-lg transition-transform duration-300 hover:scale-105"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-mokshaa-charcoal"
        aria-hidden="true"
      >
        <path d="M16.001 3C9.373 3 4 8.373 4 15.001c0 2.348.686 4.53 1.868 6.37L4 29l7.798-1.83a11.94 11.94 0 0 0 4.203.75h.001c6.627 0 12-5.373 12-12.001C28.002 8.373 22.629 3 16.001 3zm6.977 17.3c-.29.816-1.44 1.5-2.354 1.69-.63.13-1.45.234-4.22-.9-3.544-1.46-5.83-5.07-6.008-5.31-.176-.24-1.437-1.91-1.437-3.65 0-1.74.912-2.6 1.235-2.96.323-.36.706-.45.94-.45.234 0 .47 0 .674.01.216.01.505-.082.79.603.29.7.98 2.44 1.065 2.62.088.18.146.39.03.63-.117.24-.176.39-.35.6-.176.21-.37.47-.53.63-.176.176-.36.367-.155.72.206.353.914 1.51 1.963 2.446 1.35 1.204 2.487 1.577 2.84 1.753.353.176.56.147.767-.09.207-.235.882-1.03 1.117-1.384.235-.353.47-.294.79-.176.324.117 2.06.97 2.413 1.147.353.176.588.264.674.412.088.147.088.847-.203 1.663z" />
      </svg>
    </a>
  );
}

export default WhatsAppButton;