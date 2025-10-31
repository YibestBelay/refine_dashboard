// src/components/layout/Header.tsx
import React from "react";
import { Layout, Avatar, Dropdown, Menu } from "antd";
import { UserOutlined } from "@ant-design/icons";

const { Header } = Layout;

export default function AppHeader(): React.JSX.Element {
  const menu = (
    <Menu
      items={[
        { key: "1", label: "Profile" },
        { key: "2", label: "Logout" },
      ]}
    />
  );

  return (
    <Header
      style={{
        padding: "0 16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",        
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 600 }}>Dashboard</div>
      <div>
        <Dropdown overlay={menu} placement="bottomRight">
          <Avatar size="large" icon={<UserOutlined />} />
        </Dropdown>
      </div>
    </Header>
  );
}
