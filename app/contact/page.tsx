"use client";

import { Form, Input, Button, Card, Row, Col, Space } from "antd";
import {
    PhoneOutlined,
    EnvironmentOutlined,
    MailOutlined,
} from "@ant-design/icons";
import MainLayout from "../MainLayout";
import { AnimatedSection } from "../AnimatedSection";

export default function ContactPage() {
    return (
        <MainLayout>
            <AnimatedSection>
                <Row gutter={[24, 24]}>
                    <Col xs={24} lg={14}>
                        <Card
                            title="Send us a message"
                            style={{ borderRadius: 20 }}
                            bodyStyle={{ padding: 24 }}
                        >
                            <Form
                                layout="vertical"
                                onFinish={(values) => {
                                    console.log("Contact form:", values);
                                }}
                            >
                                <Form.Item
                                    label="Name"
                                    name="name"
                                    rules={[{ required: true, message: "Please enter your name" }]}
                                >
                                    <Input placeholder="Your name" />
                                </Form.Item>

                                <Form.Item
                                    label="Email"
                                    name="email"
                                    rules={[
                                        { type: "email", message: "Invalid email" },
                                        { required: true, message: "Please enter your email" },
                                    ]}
                                >
                                    <Input placeholder="you@example.com" />
                                </Form.Item>

                                <Form.Item label="Phone" name="phone">
                                    <Input placeholder="+20 ..." />
                                </Form.Item>

                                <Form.Item
                                    label="Message"
                                    name="message"
                                    rules={[
                                        { required: true, message: "Please enter your message" },
                                    ]}
                                >
                                    <Input.TextArea
                                        rows={4}
                                        placeholder="How can AMC Hospital help you?"
                                    />
                                </Form.Item>

                                <Button type="primary" htmlType="submit" size="large">
                                    Send message
                                </Button>
                            </Form>
                        </Card>
                    </Col>

                    <Col xs={24} lg={10}>
                        <Card
                            title="Contact details"
                            style={{ borderRadius: 20 }}
                            bodyStyle={{ padding: 24 }}
                        >
                            <Space direction="vertical" size={16}>
                                <div>
                                    <EnvironmentOutlined style={{ marginRight: 8 }} />
                                    9 El Kamar District, El Hadaba, Hurghada, 84511
                                </div>
                                <div>
                                    <PhoneOutlined style={{ marginRight: 8 }} />
                                    <a href="tel:+20653441110">+2 065 344 1110</a>
                                </div>
                                <div>
                                    <PhoneOutlined style={{ marginRight: 8 }} />
                                    <a href="tel:+201283441110">0128 344 1110</a> /{" "}
                                    <a href="tel:+201111107006">0111 110 7006</a>
                                </div>
                                <div>
                                    <MailOutlined style={{ marginRight: 8 }} />
                                    <a href="mailto:info@amc-redsea.com">
                                        info@amc-redsea.com
                                    </a>
                                </div>
                            </Space>
                        </Card>
                    </Col>
                </Row>
            </AnimatedSection>
        </MainLayout>
    );
}