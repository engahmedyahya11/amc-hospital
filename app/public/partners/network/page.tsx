"use client";

import { Row, Col, Tag, Button } from "antd";
import {
    EnvironmentOutlined,
    CompassOutlined,
    ClusterOutlined,
    PhoneOutlined,
} from "@ant-design/icons";
import Image from "next/image";
import MainLayout from "../MainLayout";
import { MotionCard } from "../MotionCard";
import { AnimatedSection } from "../AnimatedSection";

// أنواع البيانات
type Branch = {
    key: string;
    name: string;
    city: string;
    role: string;
    address: string;
    url: string;
    imageSrc: string;
    tag: string;
    phone: string;
};

type Partner = {
    key: string;
    name: string;
    role: string;
    url: string;
    imageSrc: string;
    tag: string;
    extra?: string;
};

// بيانات المستشفيات (الفروع)
const branches: Branch[] = [
    {
        key: "hurghada",
        name: "AMC Hurghada — Flagship",
        city: "Hurghada, Red Sea",
        role: "26‑bed 24/7 emergency hospital with ICU, ER and cardiac cath lab.",
        address: "9 El Kamar District, El Hadaba, Hurghada, 84511",
        url: "https://www.amc-redsea.com/partners/amc-hurghada",
        imageSrc: "/branches/hurghada/Hurghada 1.jpg",
        tag: "Flagship",
        phone: "+2 065 344 1110",
    },
    {
        key: "marsa-alam",
        name: "AMC Marsa Alam",
        city: "Marsa Alam, Red Sea",
        role: "Coastal hospital with ER, ICU, radiology and on‑site lab.",
        address: "Marsa Alam, Red Sea, Egypt",
        url: "https://www.amc-redsea.com/partners/marsa-alam",
        imageSrc: "/branches/marsa-alam/Marsa alam 1_9394c_lg.jpg",
        tag: "Coastal",
        phone: "+2 065 333 0000",
    },
    {
        key: "luxor",
        name: "AMC Medina Luxor",
        city: "Medina, Luxor",
        role: "Multispecialty hospital with CT/MRI, ICU, surgical & diagnostic services.",
        address: "Medina Medical Center, Luxor, Egypt",
        url: "https://www.amc-redsea.com/partners/medina-luxor",
        imageSrc: "/branches/Luxor/Luxor 1_0ab3b_lg.jpg",
        tag: "Upper Egypt",
        phone: "+2 095 222 0000",
    },
    {
        key: "aswan",
        name: "AMC Aswan",
        city: "Aswan, Upper Egypt",
        role: "Newest hospital with ER, ICU, radiology and modern inpatient facilities.",
        address: "Aswan, Egypt",
        url: "https://www.amc-redsea.com/partners/aswan",
        imageSrc: "/branches/aswan/Aswan 1.jpg",
        tag: "Newest",
        phone: "+2 097 222 0000",
    },
];

// بيانات الشركاء (DMS / Clinica / Consolto)
const partners: Partner[] = [
    {
        key: "dms",
        name: "DMS Clinics",
        role: "Outpatient clinics, radiology, lab, ambulance & travel assistance.",
        url: "https://www.amc-redsea.com/partners/dms",
        imageSrc: "/partners/dms/DMS 1_9439c_lg.jpg",
        tag: "Partner – Diagnostics",
        extra:
            "X‑ray, Doppler, Duplex, echocardiography, lab, ambulance & travel assistance services.",
    },
    {
        key: "clinica",
        name: "Clinica Egypt",
        role: "Hotel‑based clinics & home‑care across main tourist destinations.",
        url: "https://clinica-egypt.com/",
        imageSrc: "/partners/clinica/clinica-logo.png",
        tag: "Partner – Clinics & Homecare",
        extra:
            "Hotel clinics & home visits in Hurghada, Sharm El‑Sheikh, Marsa Alam and other cities.",
    },
    {
        key: "consolto",
        name: "Consolto Egypt",
        role: "Telemedicine and international patient coordination for AMC network.",
        url: "https://consolto-egypt.com",
        imageSrc: "/partners/consolto/consolto-hospital_95a42_lg.jpg",
        tag: "Telemedicine",
        extra:
            "Virtual consultations, coordination for AMC Hurghada, Marsa Alam, Aswan and Medina Luxor.",
    },
];

export default function NetworkPage() {
    return (
        <MainLayout>
            {/* HOSPITALS & BRANCHES */}
            <AnimatedSection>
                <h1 style={{ fontSize: 28, marginBottom: 8 }}>
                    AMC Hospitals & Network
                </h1>
                <p style={{ marginBottom: 24, maxWidth: 720 }}>
                    Pick a hospital to view its location, contact details and open the
                    official AMC page.
                </p>

                <Row gutter={[24, 24]}>
                    {branches.map((branch) => (
                        <Col key={branch.key} xs={24} md={12} xl={6}>
                            <MotionCard bodyStyle={{ padding: 0 }}>
                                <div style={{ position: "relative", height: 150 }}>
                                    <Image
                                        src={branch.imageSrc}
                                        alt={branch.name}
                                        fill
                                        style={{
                                            objectFit: "cover",
                                            borderTopLeftRadius: 20,
                                            borderTopRightRadius: 20,
                                        }}
                                    />
                                </div>

                                <div style={{ padding: 20 }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            marginBottom: 8,
                                        }}
                                    >
                                        <h3 style={{ marginBottom: 0 }}>{branch.name}</h3>
                                        <Tag color="blue">{branch.tag}</Tag>
                                    </div>

                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 6,
                                            marginBottom: 8,
                                            opacity: 0.85,
                                        }}
                                    >
                                        <ClusterOutlined />
                                        <span>{branch.city}</span>
                                    </div>

                                    <p style={{ marginBottom: 8, opacity: 0.85 }}>
                                        {branch.role}
                                    </p>

                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 6,
                                            fontSize: 13,
                                            opacity: 0.9,
                                            marginBottom: 12,
                                        }}
                                    >
                                        <EnvironmentOutlined />
                                        <span>{branch.address}</span>
                                    </div>

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            marginBottom: 16,
                                            fontSize: 13,
                                        }}
                                    >
                                        <span>{branch.phone}</span>
                                        <a href={`tel:${branch.phone.replace(/\s+/g, "")}`}>
                                            Call
                                        </a>
                                    </div>

                                    <Button
                                        type="primary"
                                        block
                                        icon={<CompassOutlined />}
                                        href={branch.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View on AMC website
                                    </Button>
                                </div>
                            </MotionCard>
                        </Col>
                    ))}
                </Row>
            </AnimatedSection>

            {/* PARTNERS */}
            <AnimatedSection>
                <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 8 }}>
                    Partners & Services
                </h2>
                <p style={{ marginBottom: 24, maxWidth: 720 }}>
                    Strategic partners extending AMC services with clinics, diagnostics
                    and telemedicine.
                </p>

                <Row gutter={[24, 24]}>
                    {partners.map((partner) => (
                        <Col key={partner.key} xs={24} md={12} xl={8}>
                            <MotionCard bodyStyle={{ padding: 20 }}>
                                <div
                                    style={{
                                        display: "flex",
                                        gap: 16,
                                        alignItems: "center",
                                        marginBottom: 12,
                                    }}
                                >
                                    <div
                                        style={{
                                            position: "relative",
                                            width: 54,
                                            height: 54,
                                            borderRadius: 18,
                                            overflow: "hidden",
                                            background: "#f0f2f5",
                                        }}
                                    >
                                        <Image
                                            src={partner.imageSrc}
                                            alt={partner.name}
                                            fill
                                            style={{ objectFit: "cover" }}
                                        />
                                    </div>

                                    <div>
                                        <div style={{ fontWeight: 600 }}>{partner.name}</div>
                                        <div style={{ fontSize: 13, opacity: 0.85 }}>
                                            {partner.role}
                                        </div>
                                    </div>
                                </div>

                                {partner.extra && (
                                    <p style={{ fontSize: 13, opacity: 0.9, marginBottom: 16 }}>
                                        {partner.extra}
                                    </p>
                                )}

                                <Button
                                    type="link"
                                    href={partner.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ padding: 0 }}
                                >
                                    Learn more
                                </Button>
                            </MotionCard>
                        </Col>
                    ))}
                </Row>

                <div
                    style={{
                        marginTop: 32,
                        padding: 16,
                        borderRadius: 16,
                        background: "rgba(22, 119, 255, 0.06)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                    }}
                >
                    <PhoneOutlined />
                    <span style={{ fontSize: 13 }}>AMC Group hotline: 19262</span>
                </div>
            </AnimatedSection>
        </MainLayout>
    );
}