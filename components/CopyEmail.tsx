"use client";

// A self-contained enhancement so the static export needs no page hydration.
const enhance = `
const button = document.querySelector('[data-copy]');
if (button && navigator.clipboard) {
  const link = button.previousElementSibling;
  const status = button.nextElementSibling;
  let reset;
  button.hidden = false;
  button.onclick = async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(link.textContent);
      button.textContent = 'Copied';
      status.textContent = 'Email copied';
    } catch {
      button.textContent = 'Copy failed';
      status.textContent = 'Could not copy email';
    }
    reset = setTimeout(() => {
      button.textContent = 'Copy';
      status.textContent = '';
    }, 2000);
  };
}`;
export default function CopyEmail() {
  return (
    <>
      {/* The standalone module unhides this before dev hydration. */}
      <button hidden suppressHydrationWarning type="button" data-copy="">
        Copy
      </button>
      <span
        aria-live="polite"
        style={{ position: "absolute", clipPath: "inset(50%)" }}
      />
      <script
        type="module"
        data-copy-script=""
        dangerouslySetInnerHTML={{ __html: enhance }}
      />
    </>
  );
}
