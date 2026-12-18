'use client';

import Link from 'next/link';
import { brl } from '../lib/billing';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '../animations/variants';

interface CourseHeroProps {
  course: string;
  title: string;
  text: string;
  /** total de aulas do curso, vindo do banco */
  lessonCount: number;
  freeLessonSlug: string;
  /** mensalidade em R$; null = ainda sem preço (sem botão de assinatura) */
  price?: number | null;
}

export default function CourseHero({ course, title, text, lessonCount, freeLessonSlug, price }: CourseHeroProps) {
  return (
    <section className="pt-20 pb-16 md:pt-28 md:pb-24 relative">
      <div className="absolute left-2 sm:left-4 md:left-8 top-20 bottom-0 w-px bg-accent-primary/30" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 pl-6 sm:pl-8 md:pl-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-3 py-1 bg-accent-secondary/10 text-accent-secondary-strong rounded-full text-sm font-medium">
              Curso online · 7 módulos · {lessonCount} aulas
            </span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-base mb-6 leading-tight">
            {title}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-text mb-8 max-w-2xl sm:text-justify">
            7 módulos, {lessonCount} aulas: {text}
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            {price ? (
              <Link
                href={`/assinar/${course}`}
                className="block w-full sm:w-auto text-center px-6 py-3.5 bg-accent-secondary text-base font-semibold rounded-lg hover:bg-accent-secondary/90 active:scale-95 transition-all"
              >
                Assinar por {brl(price)}/mês
              </Link>
            ) : null}
            <Link
              href={`/cursos/${course}/aulas/${freeLessonSlug}`}
              className={`block w-full sm:w-auto text-center px-6 py-3.5 font-semibold rounded-lg active:scale-95 transition-all ${
                price
                  ? 'bg-transparent border border-gray-200 text-text hover:border-gray-300'
                  : 'bg-accent-secondary text-base hover:bg-accent-secondary/90'
              }`}
            >
              {price ? 'Ver aula grátis' : 'Começar agora'}
            </Link>
            <a
              href="#modulos"
              className="block w-full sm:w-auto text-center px-6 py-3.5 bg-transparent border border-gray-200 text-text font-semibold rounded-lg hover:border-gray-300 active:scale-95 transition-all"
            >
              Ver todos os módulos
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
