import "./globals.css";

export const metadata = {
  title: "毛茸茸小站 | 社区宠物洗护店",
  description: "社区里的安心宠物洗护店，提供洗澡、修剪、去浮毛、猫咪舒缓洗护和预约到店服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
