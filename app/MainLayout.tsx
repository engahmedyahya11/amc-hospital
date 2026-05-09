"use client";

import { Layout, Menu, Button } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    HomeOutlined,
    AppstoreOutlined,
    MedicineBoxOutlined,
    SafetyCertificateOutlined,
    CarOutlined,
    TeamOutlined,
    IdcardOutlined,
    PhoneOutlined,
    ClusterOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

const menuItems = [
    { key: "/", icon: <HomeOutlined />, label: <Link href="/">Home</Link> },
    {
        key: "/departments",
        icon: <AppstoreOutlined />,
        label: <Link href="/departments">Departments</Link>,
    },
    {
        key: "/services",
        icon: <MedicineBoxOutlined />,
        label: <Link href="/services">Services</Link>,
    },
    {
        key: "/insurance",
        icon: <SafetyCertificateOutlined />,
        label: <Link href="/insurance">Insurance</Link>,
    },
    {
        key: "/the-fleet",
        icon: <CarOutlined />,
        label: <Link href="/the-fleet">Fleet</Link>,
    },
    {
        key: "/team",
        icon: <TeamOutlined />,
        label: <Link href="/team">Team</Link>,
    },
    {
        key: "/careers",
        icon: <IdcardOutlined />,
        label: <Link href="/careers">Careers</Link>,
    },
    {
        key: "/network",
        icon: <ClusterOutlined />,
        label: <Link href="/network">Branches</Link>,
    },
    {
        key: "/contact",
        icon: <PhoneOutlined />,
        label: <Link href="/contact">Contact</Link>,
    },
];

type Props = {
    children: React.ReactNode;
};

export default function MainLayout({ children }: Props) {
    const pathname = usePathname();

    const selectedKey =
        menuItems.find((item) =>
            item.key === "/" ? pathname === "/" : pathname.startsWith(item.key)
        )?.key ?? "/";

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Header
                style={{
                    display: "flex",
                    alignItems: "center",
                    paddingInline: 32,
                    background: "rgba(15, 50, 80, 0.95)",
                    borderBottom: "1px solid rgba(255,255,255,0.12)",
                }}
            >
                <div
                    style={{
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 20,
                        marginRight: 32,
                        letterSpacing: 0.5,
                    }}
                >
                    AMC Hospital
                </div>

                <Menu
                    theme="dark"
                    mode="horizontal"
                    selectedKeys={[selectedKey]}
                    items={menuItems}
                    style={{
                        flex: 1,
                        minWidth: 0,
                        background: "transparent",
                    }}
                />

                <a href="tel:+20653441110">
                    <Button type="primary" style={{ marginLeft: 24 }}>
                        24/7 Emergency
                    </Button>
                </a>
            </Header>

            <Content
                style={{
                    padding: "40px 48px",
                    background:
                        "radial-gradient(circle at top, #e6f7ff, #f9fbff 40%, #ffffff)",
                }}
            >
                {children}
            </Content>

            <Footer style={{ textAlign: "center" }}>
                AMC Hospital, Red Sea © {new Date().getFullYear()}
            </Footer>
        </Layout>
    );
}