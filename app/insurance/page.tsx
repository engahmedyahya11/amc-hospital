"use client";

import { Row, Col, Tag, Card, Alert } from "antd";
import { SafetyCertificateOutlined } from "@ant-design/icons";
import MainLayout from "../MainLayout";
import { AnimatedSection } from "../AnimatedSection";

const insurancePartners = [
    { key: "partner1", name: "Major International Insurer 1" },
    { key: "partner2", name: "Major International Insurer 2" },
    { key: "partner3", name: "Egyptian Insurance Company" },
];

export default function InsurancePage() {
    return (
        <MainLayout>
            <AnimatedSection>
                <h1 style={{ fontSize: 28, marginBottom: 8 }}>Insurance</h1>
                <p style={{ marginBottom: 16, maxWidth: 640 }}>
                    AMC Hospital cooperates with multiple international and local
                    insurance companies to support tourists and residents.
                </p>

                <Alert
                    type="info"
                    showIcon
                    style={{ marginBottom: 24, maxWidth: 640 }}
                    message="Rapid discharge concept"
                    description="The hospital aims to discharge patients as soon as medically safe so they can enjoy their stay in the Red Sea region."
                />

                <Row gutter={[16, 16]}>
                    {insurancePartners.map((partner) => (
                        <Col key={partner.key} xs={24} sm={12} lg={8}>
                            <Card
                                hoverable
                                style={{ borderRadius: 16 }}
                                bodyStyle={{ display: "flex", alignItems: "center", gap: 12 }}
                            >
                                <SafetyCertificateOutlined
                                    style={{
                                        fontSize: 26,
                                        color: "#1677ff",
                                    }}
                                />
                                <div>
                                    <div style={{ fontWeight: 600 }}>{partner.name}</div>
                                    <Tag color="blue" style={{ marginTop: 6 }}>
                                        Insurance partner
                                    </Tag>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </AnimatedSection>
        </MainLayout>
    );
}