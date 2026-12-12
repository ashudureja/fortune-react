const MEANING = { V: "Vegetarian, no egg", GF: "Gluten free" };

/* V or GF marker */
export default function Tag({ children }) {
  return (
    <span
      title={MEANING[children]}
      className="inline-grid h-5 min-w-[22px] place-items-center rounded-md bg-white px-1.5 font-sans text-[10.5px] leading-none font-bold tracking-[0.04em] text-soft shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
    >
      {children}
    </span>
  );
}
