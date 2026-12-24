/**
 * Tiny soft copy of a hero still, sent inside the page itself. It shows at
 * first paint and the sharp still covers it as soon as that has loaded.
 */
export default function HeroPreview({
  desktop,
  mobile,
  className = "",
}: {
  desktop: string;
  mobile?: string;
  className?: string;
}) {
  return (
    <picture>
      {mobile && <source media="(max-aspect-ratio: 1/1)" srcSet={mobile} />}
      <img
        src={desktop}
        alt=""
        decoding="sync"
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
    </picture>
  );
}
