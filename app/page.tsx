"use client";

import { Button } from "antd";
import { motion } from "framer-motion";
import MainLayout from "./MainLayout";

const heroCardVariants = {
  initial: { opacity: 0, y: 40, scale: 0.96 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const floatingBadgeVariants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.3, duration: 0.6 },
  },
};

const pillsVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.5, duration: 0.5 },
  },
};

export default function Home() {
  return (
    <MainLayout>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
          gap: 40,
          alignItems: "center",
        }}
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "4px 12px",
                borderRadius: 999,
                background: "rgba(22, 119, 255, 0.1)",
                color: "#1677ff",
                fontSize: 12,
                marginBottom: 12,
              }}
            >
              24/7 Emergency • Red Sea
            </span>

            <h1
              style={{
                fontSize: 36,
                lineHeight: 1.2,
                marginBottom: 12,
              }}
            >
              Advanced care for residents
              <br />
              and tourists in the Red Sea.
            </h1>

            <p
              style={{
                marginBottom: 24,
                maxWidth: 520,
                opacity: 0.8,
              }}
            >
              AMC Hospital combines specialized surgery, intensive care, and
              emergency services to support patients across Hurghada and the
              Red Sea region.
            </p>
          </motion.div>

          <motion.div
            variants={pillsVariants}
            initial="initial"
            animate="animate"
            style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
          >
            <a href="tel:+20653441110">
              <Button type="primary" size="large">
                Call 24/7 Emergency
              </Button>
            </a>
            <a href="/contact">
              <Button size="large">Book an appointment</Button>
            </a>
          </motion.div>

          <motion.div
            variants={floatingBadgeVariants}
            initial="initial"
            animate="animate"
            style={{
              marginTop: 24,
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              fontSize: 13,
            }}
          >
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(15, 50, 80, 0.04)",
              }}
            >
              • Operating Theatres
            </div>
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(15, 50, 80, 0.04)",
              }}
            >
              • ICU & Critical Care
            </div>
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(15, 50, 80, 0.04)",
              }}
            >
              • Inpatient Rooms
            </div>
          </motion.div>
        </div>

        {/* باقي الكود بتاع الكارت 3D زي ما هو (نفس اللي عندك دلوقتي) */}
        {/* لو سهلة ليك سيبه زي ما هو، مفيش حاجة اتغيرت في الجزء اليمين */}
      </div>
    </MainLayout>
  );
}