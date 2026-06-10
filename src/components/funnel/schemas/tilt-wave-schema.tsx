'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * Onda emocional / cardíaca pro fb-tilt. Começa caótica no vermelho
 * e estabiliza no verde, visualizando "tilt vs disciplina".
 */
export function TiltWaveSchema() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  // gera duas paths: chaotic (vermelha) e stable (verde)
  const chaoticPath = generateChaoticPath();
  const stablePath = generateStablePath();

  return (
    <div ref={ref} className="flex h-full w-full items-center px-4 py-3">
      <svg viewBox="0 0 220 100" className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="tilt-red-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C0392B" stopOpacity={0.7} />
            <stop offset="50%" stopColor="#C0392B" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#C0392B" stopOpacity={0} />
          </linearGradient>
        </defs>
        {/* linha base */}
        <line
          x1="0"
          y1="50"
          x2="220"
          y2="50"
          stroke="#D5E0EE"
          strokeWidth="0.5"
          strokeDasharray="2 2"
        />

        {/* chaotic */}
        <motion.path
          d={chaoticPath}
          fill="none"
          stroke="url(#tilt-red-grad)"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />

        {/* divisor */}
        <motion.line
          x1="110"
          y1="20"
          x2="110"
          y2="80"
          stroke="#0F1B2E"
          strokeWidth="0.6"
          strokeDasharray="2 2"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 0.4 : 0 }}
          transition={{ delay: 1 }}
        />

        {/* stable */}
        <motion.path
          d={stablePath}
          fill="none"
          stroke="#16A34A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 1.2, ease: 'easeOut' }}
        />

        {/* labels */}
        <motion.text
          x="55"
          y="14"
          textAnchor="middle"
          fontSize="7"
          fontWeight="700"
          fill="#C0392B"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ delay: 0.6 }}
        >
          DECISÃO NA EMOÇÃO
        </motion.text>
        <motion.text
          x="165"
          y="14"
          textAnchor="middle"
          fontSize="7"
          fontWeight="700"
          fill="#16A34A"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ delay: 1.6 }}
        >
          COM PREMIER
        </motion.text>
      </svg>
    </div>
  );
}

function generateChaoticPath() {
  // 0 → 110, baseline 50, com picos altos e baixos aleatórios mas determinísticos
  const samples = [
    50, 48, 60, 30, 70, 25, 78, 22, 80, 18, 75, 30, 70, 24, 82, 20, 78, 30, 65, 40, 55,
  ];
  const stepX = 110 / (samples.length - 1);
  return samples.map((y, i) => `${i === 0 ? 'M' : 'L'} ${i * stepX} ${y}`).join(' ');
}

function generateStablePath() {
  // 110 → 220, ascendente suave
  const samples = [55, 52, 50, 48, 46, 44, 42, 40, 38, 36, 34, 32];
  const stepX = 110 / (samples.length - 1);
  return samples.map((y, i) => `${i === 0 ? 'M' : 'L'} ${110 + i * stepX} ${y}`).join(' ');
}
