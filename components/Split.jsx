import { Children, cloneElement, isValidElement } from 'react';

/**
 * Splits heading text into masked words that animate in when `.split` gets `.in`.
 * Works with plain strings, <em> (or any element) wrappers and <br />.
 * Server-safe: no client JS needed for the markup.
 */
export default function Split({ as: Tag = 'h2', className = '', children, ...rest }) {
  let i = 0;
  const walk = nodes =>
    Children.map(nodes, child => {
      if (typeof child === 'string' || typeof child === 'number') {
        return String(child)
          .split(/(\s+)/)
          .filter(Boolean)
          .map((part, k) =>
            /^\s+$/.test(part) ? (
              ' '
            ) : (
              <span className="w" key={`${i}-${k}`}>
                <span style={{ '--i': i++ }}>{part}</span>
              </span>
            )
          );
      }
      if (isValidElement(child)) {
        if (child.type === 'br') return child;
        return cloneElement(child, undefined, walk(child.props.children));
      }
      return child;
    });

  return (
    <Tag className={`split ${className}`.trim()} {...rest}>
      {walk(children)}
    </Tag>
  );
}
