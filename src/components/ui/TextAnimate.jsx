import { motion } from "motion/react";

const animationVariants = {
  calmInUp: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.02, delayChildren: 0.12 * i },
      }),
    },
    child: {
      hidden: {
        y: "140%",
        opacity: 0,
      },
      visible: {
        y: "0%",
        opacity: 1,
        transition: {
          ease: [0.125, 0.92, 0.69, 0.975],
          duration: 0.85,
        },
      },
    },
  },
  shiftInUp: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.025, delayChildren: 0.1 * i },
      }),
    },
    child: {
      hidden: {
        y: "100%",
        opacity: 0,
      },
      visible: {
        y: "0%",
        opacity: 1,
        transition: {
          ease: [0.22, 1, 0.36, 1],
          duration: 0.75,
        },
      },
    },
  },
  whipInUp: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.02, delayChildren: 0.1 * i },
      }),
    },
    child: {
      hidden: {
        y: "120%",
        opacity: 0,
      },
      visible: {
        y: "0%",
        opacity: 1,
        transition: {
          ease: [0.5, -0.15, 0.25, 1.05],
          duration: 0.7,
        },
      },
    },
  },
  rollIn: {
    container: {
      hidden: {},
      visible: (i = 1) => ({
        transition: { staggerChildren: 0.03, delayChildren: 0.1 * i },
      }),
    },
    child: {
      hidden: {
        opacity: 0,
        y: "0.35em",
      },
      visible: {
        opacity: 1,
        y: "0em",
        transition: {
          duration: 0.6,
          ease: [0.65, 0, 0.75, 1],
        },
      },
    },
  },
  fadeInUp: {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.03, delayChildren: 0.15 },
      },
    },
    child: {
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      },
      hidden: { opacity: 0, y: 16 },
    },
  },
};

export function TextAnimate({
  text,
  type = "calmInUp",
  delay = 0,
  splitBy = "characters",
  as = "span",
  className = "",
  childClassName = "",
  ...props
}) {
  const Tag = motion[as] || motion.span;
  const { container, child } = animationVariants[type] || animationVariants.calmInUp;

  if (splitBy === "words") {
    const words = text.split(" ");
    return (
      <Tag
        variants={container}
        initial="hidden"
        animate="visible"
        custom={delay + 1}
        className={`inline-flex flex-wrap overflow-hidden ${className}`}
        {...props}
      >
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden mr-[0.25em]">
            <motion.span
              variants={child}
              className={`inline-block ${childClassName}`}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    );
  }

  // Split by words first so wrapping doesn't break mid-word, then animate each character
  const words = text.split(" ");

  return (
    <Tag
      variants={container}
      initial="hidden"
      animate="visible"
      custom={delay + 1}
      className={`inline-flex flex-wrap overflow-hidden ${className}`}
      {...props}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-flex whitespace-nowrap overflow-hidden mr-[0.28em]"
        >
          {Array.from(word).map((char, charIndex) => (
            <span key={charIndex} className="inline-block overflow-hidden">
              <motion.span
                variants={child}
                className={`inline-block ${childClassName}`}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export default TextAnimate;
