"use client";

import { Row, Col, Tag, Avatar } from "antd";
import {
    UserOutlined,
    MedicineBoxOutlined,
} from "@ant-design/icons";
import MainLayout from "../MainLayout";
import { MotionCard } from "../MotionCard";
import { AnimatedSection } from "../AnimatedSection";

type TeamMember = {
    key: string;
    name: string;
    title: string;
    department: string;
    roleTag: string;
};

const team: TeamMember[] = [
    {
        key: "ceo",
        name: "Dr. Ahmed Hassan",
        title: "Chief Executive Officer",
        department: "Management",
        roleTag: "Management",
    },
    {
        key: "medical-director",
        name: "Dr. Sara Ali",
        title: "Medical Director",
        department: "Clinical",
        roleTag: "Medical Director",
    },
    {
        key: "ortho",
        name: "Dr. Mohamed Ibrahim",
        title: "Consultant Orthopedic Surgeon",
        department: "Orthopedics",
        roleTag: "Consultant",
    },
    {
        key: "icu",
        name: "Dr. Mona Samir",
        title: "ICU Consultant",
        department: "ICU & Critical Care",
        roleTag: "Consultant",
    },
];

export default function TeamPage() {
    return (
        <MainLayout>
            <AnimatedSection>
                <h1 style={{ fontSize: 28, marginBottom: 8 }}>Our Team</h1>
                <p style={{ marginBottom: 24, maxWidth: 680 }}>
                    A sample view of AMC Hospital leadership and medical staff. Later we
                    can replace this with real data from HR.
                </p>

                <Row gutter={[24, 24]}>
                    {team.map((member) => (
                        <Col key={member.key} xs={24} sm={12} lg={12} xl={6}>
                            <MotionCard bodyStyle={{ padding: 20 }}>
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 14,
                                        marginBottom: 16,
                                    }}
                                >
                                    <Avatar
                                        size={52}
                                        icon={
                                            member.department === "Clinical" ||
                                                member.department === "Orthopedics" ||
                                                member.department === "ICU & Critical Care" ? (
                                                <MedicineBoxOutlined />
                                            ) : (
                                                <UserOutlined />
                                            )
                                        }
                                        style={{
                                            background:
                                                "linear-gradient(135deg, #1677ff 0%, #40a9ff 100%)",
                                        }}
                                    />
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{member.name}</div>
                                        <div style={{ opacity: 0.8 }}>{member.title}</div>
                                    </div>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <Tag color="blue">{member.department}</Tag>
                                    <Tag color="geekblue">{member.roleTag}</Tag>
                                </div>
                            </MotionCard>
                        </Col>
                    ))}
                </Row>
            </AnimatedSection>
        </MainLayout>
    );
}