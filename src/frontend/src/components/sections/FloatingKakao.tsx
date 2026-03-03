import { motion } from "motion/react";

export function FloatingKakao() {
  return (
    <motion.a
      href="http://pf.kakao.com/_xhSIFG/chat"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
      style={{ backgroundColor: "#FEE500" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      data-ocid="kakao.floating_button"
      aria-label="카카오톡 상담"
    >
      {/* Kakao speech bubble icon */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        role="img"
        aria-label="카카오톡"
      >
        <title>카카오톡</title>
        <path
          d="M12 3C7.03 3 3 6.36 3 10.5C3 13.1 4.47 15.4 6.79 16.82L5.97 20L9.56 17.7C10.35 17.89 11.16 18 12 18C16.97 18 21 14.64 21 10.5C21 6.36 16.97 3 12 3Z"
          fill="#391B1B"
        />
      </svg>
    </motion.a>
  );
}
