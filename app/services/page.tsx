"use client";

import { Row, Col, Tag } from "antd";
import {
    ExperimentOutlined,
    ScanOutlined,
    MedicineBoxOutlined,
} from "@ant-design/icons";
import MainLayout from "../MainLayout";
import { MotionCard } from "../MotionCard";
import { AnimatedSection } from "../AnimatedSection";

const services = [
    {
        key: "lab",
        icon: <ExperimentOutlined />,
        name: "Laboratory",
        desc: "Same‑day service for a wide range of diagnostic tests, supporting accurate and fast diagnosis.",
        tag: "Diagnostics",
    },
    {
        key: "imaging",
        icon: <ScanOutlined />,
        name: "Imaging Services",
        desc: "Comprehensive imaging: X‑ray, ultrasound, Echo Doppler and Duplex to support all departments.",
        tag: "Imaging",
    },
    {
        key: "pharmacy",
        icon: <MedicineBoxOutlined />,
        name: "Clinical Pharmacy",
        desc: "High‑quality medication service for inpatients and outpatients, prepared by qualified pharmacists.",
        tag: "Pharmacy",
    },
];

export default function ServicesPage() {
    return (
        <MainLayout>
            <AnimatedSection>
                <h1 style={{ fontSize: 28, marginBottom: 8 }}>Services</h1>
                <p style={{ marginBottom: 24, maxWidth: 640 }}>
                    Core hospital services supporting diagnosis and treatment at AMC
                    Hospital, Red Sea.
                </p>

                <Row gutter={[24, 24]}>
                    {services.map((service) => (
                        <Col key={service.key} xs={24} sm={12} lg={8}>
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
                                            "linear-gradient(135deg, #13c2c2 0%, #36cfc9 100%)",
                                        color: "#fff",
                                        marginBottom: 16,
                                        fontSize: 22,
                                    }}
                                >
                                    {service.icon}
                                </div>

                                <h3 style={{ marginBottom: 8 }}>{service.name}</h3>
                                <p style={{ marginBottom: 16, opacity: 0.85 }}>
                                    {service.desc}
                                </p>
                                <Tag color="geekblue">{service.tag}</Tag>
                            </MotionCard>
                        </Col>
                    ))}
                </Row>
            </AnimatedSection>
        </MainLayout>
    );
}