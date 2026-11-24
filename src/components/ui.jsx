/** Small label + heading (+ optional intro) used at the top of sections. */
export function Heading({ label, title, intro, light = false, center = false }) {
  return (
    <div className={`heading${light ? " light" : ""}${center ? " center" : ""}`}>
      {label && <p className="label">{label}</p>}
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
    </div>
  );
}

/** Photo with an optional caption. */
export function Photo({ src, alt, caption, className = "", priority = false, captionStyle = "below" }) {
  return (
    <figure className={`photo ${className} cap-${captionStyle}`}>
      <div className="photo-frame">
        <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Wordmark({ name }) {
  return <span className="wordmark">{name}</span>;
}
