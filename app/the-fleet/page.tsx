"use client";

import { Row, Col, Tag } from "antd";
import {
    CarOutlined,
    RocketOutlined,
    ToolOutlined,
} from "@ant-design/icons";
import MainLayout from "../MainLayout";
import { MotionCard } from "../MotionCard";
import { AnimatedSection } from "../AnimatedSection";

const fleet = [
    {
        key: "ambulance",
        icon: <CarOutlined />,
        name: "Advanced Ambulances",
        desc: "24/7 ambulances staffed by skilled medical professionals and equipped with ICU‑level facilities.",
        tag: "Emergency",
    },
    {
        key: "limousines",
        icon: <RocketOutlined />,
        name: "Medical Limousines",
        desc: "Luxurious limousines for non‑emergency patient transport to hospitals and medical appointments.",
        tag: "Non‑emergency",
    },
    {
        key: "operational-cars",
        icon: <ToolOutlined />,
        name: "Operational Cars",
        desc: "Vehicles supporting hospitals and healthcare facilities with staff transport and medical supplies.",
        tag: "Operations",
    },
];

export default function FleetPage() {
    return (
        <MainLayout>
            <AnimatedSection>
                <h1 style={{ fontSize: 28, marginBottom: 8 }}>The Fleet</h1>
                <p style={{ marginBottom: 24, maxWidth: 640 }}>
                    Specialized medical transportation solutions by AMC to support
                    emergencies, non‑emergencies, and hospital operations.
                </p>

                <Row gutter={[24, 24]}>
                    {fleet.map((item) => (
                        <Col key={item.key} xs={24} sm={12} lg={8}>
                            <MotionCard>
                                <div
                                    style={{
                                        width: 44,
                                        height: 44,
                                        borderRadius: 16,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background:
                                            "linear-gradient(135deg, #fa8c16 0%, #faad14 100%)",
                                        color: "#fff",
                                        marginBottom: 16,
                                        fontSize: 22,
                                    }}
                                >
                                    {item.icon}
                                </div>

                                <h3 style={{ marginBottom: 8 }}>{item.name}</h3>
                                <p style={{ marginBottom: 16, opacity: 0.85 }}>{item.desc}</p>
                                <Tag color="orange">{item.tag}</Tag>
                            </MotionCard>
                        </Col>
                    ))}
                </Row>
            </AnimatedSection>
        </MainLayout>
    );
}