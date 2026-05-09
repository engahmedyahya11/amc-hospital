"use client";

import { Card, CardProps } from "antd";
import { motion } from "framer-motion";

type MotionCardProps = CardProps & {
    children: React.ReactNode;
};

export function MotionCard({
    children,
    style,
    bodyStyle,
    ...rest
}: MotionCardProps) {
    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            style={{
                borderRadius: 20,
                boxShadow: "0 20px 60px rgba(15, 50, 80, 0.16)",
                ...style,
            }}
        >
            <Card
                {...rest}
                style={{
                    borderRadius: 20,
                    border: "1px solid rgba(15, 50, 80, 0.06)",
                    margin: 0,
                }}
                bodyStyle={{ padding: 24, ...bodyStyle }}
            >
                {children}
            </Card>
        </motion.div>
    );
}