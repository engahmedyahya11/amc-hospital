"use client";

import { Row, Col, Tag } from "antd";
import {
    MedicineBoxOutlined,
    HeartOutlined,
    ExperimentOutlined,
    SmileOutlined,
} from "@ant-design/icons";
import MainLayout from "../MainLayout";
import { MotionCard } from "../MotionCard";
import { AnimatedSection } from "../AnimatedSection";

const departments = [
    {
        key: "er",
        icon: <MedicineBoxOutlined />,
        name: "Emergency & Trauma",
        desc: "24/7 emergency care for residents and tourists in the Red Sea region.",
        tag: "24/7",
    },
    {
        key: "ortho",
        icon: <HeartOutlined />,
        name: "Orthopedic Surgery",
        desc: "Advanced orthopedic and sports injury surgeries with modern operating theaters.",
        tag: "Surgery",
    },
    {
        key: "icu",
        icon: <ExperimentOutlined />,
        name: "ICU & Critical Care",
        desc: "Intensive care for critically ill patients with continuous monitoring.",
        tag: "Critical",
    },
    {
        key: "inpatients",
        icon: <SmileOutlined />,
        name: "Inpatient Rooms",
        desc: "Comfortable private and semi‑private rooms for inpatients and post‑operative care.",
        tag: "Inpatients",
    },
];

export default function DepartmentsPage() {
    return (
        <MainLayout>
            <AnimatedSection>
                <h1 style={{ fontSize: 28, marginBottom: 8 }}>Departments</h1>
                <p style={{ marginBottom: 24, maxWidth: 640 }}>
                    A quick overview of AMC Hospital departments. Later هنحقن هنا البيانات
                    الفعلية من موقع AMC ونضبط التصميم 3D أكتر.
                </p>

                <Row gutter={[24, 24]}>
                    {departments.map((dept) => (
                        <Col key={dept.key} xs={24} sm={12} lg={12} xl={6}>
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
                                            "linear-gradient(135deg, #1677ff 0%, #40a9ff 100%)",
                                        color: "#fff",
                                        marginBottom: 16,
                                        fontSize: 22,
                                    }}
                                >
                                    {dept.icon}
                                </div>

                                <h3 style={{ marginBottom: 8 }}>{dept.name}</h3>
                                <p style={{ marginBottom: 16, opacity: 0.85 }}>{dept.desc}</p>
                                <Tag color="blue">{dept.tag}</Tag>
                            </MotionCard>
                        </Col>
                    ))}
                </Row>
            </AnimatedSection>
        </MainLayout>
    );
}