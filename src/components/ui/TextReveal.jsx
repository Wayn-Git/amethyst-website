import React, { Fragment } from 'react';
import { motionTokens } from './motion-tokens';
import styles from './text-reveal.module.css';
import { InViewTitle } from './InViewTitle';

const MAX_STAGGER = 0.8;

function extractText(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join(' ');
  if (node && typeof node === 'object' && node.props && node.props.children) {
    return extractText(node.props.children);
  }
  return '';
}

/**
 * TextReveal component matching text-reveal.md:
 * - Words rise out of feathered clips while sharpening from a soft blur.
 * - Slower, calmer motion curve.
 */
export function TextReveal({
  text,
  children,
  as: Component = 'h2',
  className = '',
  id,
  delay = 0,
}) {
  const content = text || extractText(children) || '';
  const lines = content.split('\n').map((line) => line.split(' ').filter(Boolean));
  const count = lines.reduce((total, words) => total + words.length, 0);
  const step = Math.min(0.08, MAX_STAGGER / Math.max(count, 1));
  const blur = Component === 'p' ? motionTokens.blur.soft : motionTokens.blur.text;
  let positionIndex = 0;

  return (
    <Component
      id={id}
      className={[styles.reveal, className].filter(Boolean).join(' ')}
      style={{ '--reveal-blur': `${blur}px` }}
    >
      <span className={styles.srOnly}>{content.replace(/\n/g, ' ')}</span>
      {lines.map((words, lineIndex) => (
        <Fragment key={lineIndex}>
          <span className={styles.line} aria-hidden="true">
            {words.map((word, wordIndex) => {
              const position = positionIndex++;
              const wordDelay = delay + position * step + lineIndex * step;
              return (
                <Fragment key={`${word}-${position}`}>
                  <span className={styles.clip}>
                    <span
                      className={styles.word}
                      style={{ '--reveal-delay': `${wordDelay}s` }}
                    >
                      {word}
                    </span>
                  </span>
                  {wordIndex < words.length - 1 ? ' ' : null}
                </Fragment>
              );
            })}
          </span>
          {lineIndex < lines.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Component>
  );
}

/**
 * WordReveal / Scroll-triggered variant using restrained blur + clip rise
 */
export function WordReveal({
  text,
  children,
  className = '',
  as = 'h2',
  variant = 'blur',
  lines,
  delay = 0,
}) {
  const extracted = text || extractText(children) || '';
  return (
    <InViewTitle
      text={extracted}
      as={as}
      className={className}
      variant={variant}
      lines={lines}
    />
  );
}

export default TextReveal;
