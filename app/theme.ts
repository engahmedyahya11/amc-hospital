// app/theme.ts
import type { ThemeConfig } from "antd";

export const amcTheme: ThemeConfig = {
    token: {
        colorPrimary: "#1677ff",      // تقدر تغيرها بعد ما تقيس ألوان الموبايل أب
        colorBgBase: "#f5f8ff",
        colorText: "#112233",
        borderRadius: 10,
        fontSize: 14,
    },
    components: {
        Layout: {
            headerBg: "#0f3250",
            bodyBg: "#f5f8ff",
            footerBg: "#ffffff",
        },
        Button: {
            colorPrimary: "#1677ff",
            colorPrimaryHover: "#145fd1",
            controlHeight: 44,
            borderRadius: 999,
        },
        Card: {
            borderRadiusLG: 20,
            boxShadow:
                "0 24px 80px rgba(0, 0, 0, 0.12)",
        },
    },
};