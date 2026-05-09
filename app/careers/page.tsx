"use client";

import { Row, Col, Tag, Button, Space } from "antd";
import { IdcardOutlined } from "@ant-design/icons";
import MainLayout from "../MainLayout";
import { MotionCard } from "../MotionCard";
import { AnimatedSection } from "../AnimatedSection";

type Job = {
    key: string;
    title: string;
    department: string;
    type: string;
    location: string;
};

const jobs: Job[] = [
    {
        key: "receptionist",
        title: "Info Desk Receptionist",
        department: "Front Office",
        type: "Full‑time",
        location: "Hurghada, Red Sea",
    },
    {
        key: "icu-nurse",
        title: "ICU Registered Nurse",
        department: "ICU & Critical Care",
        type: "Full‑time",
        location: "Hurghada, Red Sea",
    },
    {
        key: "ortho-consultant",
        title: "Orthopedic Consultant",
        department: "Orthopedics",
        type: "Part‑time",
        location: "Hurghada, Red Sea",
    },
];

export default function CareersPage() {
    return (
        <MainLayout>
            <AnimatedSection>
                <Row gutter={[24, 24]}>
                    <Col xs={24} lg={10}>
                        <MotionCard>
                            <Space direction="vertical" size={16}>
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
                                        fontSize: 22,
                                    }}
                                >
                                    <IdcardOutlined />
                                </div>
                                <h1 style={{ fontSize: 26, marginBottom: 0 }}>
                                    Careers at AMC
                                </h1>
                                <p style={{ opacity: 0.85 }}>
                                    Join AMC Hospital team serving residents and tourists in the
                                    Red Sea. Later we can link this button to a real HR email or
                                    application form.
                                </p>
                                <Button type="primary" size="large">
                                    Send your CV
                                </Button>
                            </Space>
                        </MotionCard>
                    </Col>

                    <Col xs={24} lg={14}>
                        <Row gutter={[16, 16]}>
                            {jobs.map((job) => (
                                <Col key={job.key} xs={24}>
                                    <MotionCard bodyStyle={{ padding: 16 }}>
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                gap: 12,
                                            }}
                                        >
                                            <div>
                                                <div
                                                    style={{
                                                        fontWeight: 600,
                                                        marginBottom: 4,
                                                    }}
                                                >
                                                    {job.title}
                                                </div>
                                                <div
                                                    style={{
                                                        opacity: 0.8,
                                                        marginBottom: 8,
                                                    }}
                                                >
                                                    {job.location}
                                                </div>
                                                <Space wrap>
                                                    <Tag color="blue">{job.department}</Tag>
                                                    <Tag color="geekblue">{job.type}</Tag>
                                                </Space>
                                            </div>

                                            <Button type="link">Details</Button>
                                        </div>
                                    </MotionCard>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
            </AnimatedSection>
        </MainLayout>
    );
}