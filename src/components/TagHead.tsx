import { useDarkMode } from "../hooks/useDarkMode";

const ThemeSwitch = () => {
  const { isDarkMode, setDarkMode } = useDarkMode();

  const option = (dark: boolean, label: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={isDarkMode === dark}
      onClick={() => setDarkMode(dark)}
      className={`print px-3 py-2 text-[11px] leading-none transition-colors duration-100 ${
        isDarkMode === dark ? "bg-ink text-satin" : "text-ink hover:bg-ink/10"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div role="radiogroup" aria-label="Tag stock" className="flex shrink-0 border border-edge">
      {option(false, "White")}
      {option(true, "Black")}
    </div>
  );
};

const TagHead = () => (
  <header className="flex items-start justify-between gap-4 border-b border-rule px-6 py-6 md:px-10 md:py-7">
    <div>
      <h1 className="print text-[26px] leading-none tracking-[0.06em] md:text-[32px]">
        QR Code
      </h1>
      <p className="print mt-2 text-[10px] leading-none text-thread sm:text-[11px]">
        Made in your browser<span className="hidden sm:inline"> · everything local</span>
      </p>
    </div>
    <ThemeSwitch />
  </header>
);

export default TagHead;
