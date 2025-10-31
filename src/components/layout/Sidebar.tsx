// src/components/layout/Sidebar.tsx
import React, { JSX } from "react";
import { Layout, Menu } from "antd";
import {
  PieChartOutlined,
  TeamOutlined,
  ProjectOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

const { Sider } = Layout;
 
export default function Sidebar(): JSX.Element {
  const location = useLocation();

  return (
    <Sider
      breakpoint="lg"
      collapsedWidth="0"
      style={{ minHeight: "100vh" , borderRight: "1px solid #e5e5e5" }}
    >
      <div
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: 700, 
          
          
        }}
      >
        <h1>Admin Panel</h1>
      </div>

      <Menu
        theme="dark"
        mode="inline"
                selectedKeys={[location.pathname]}
        items={[
          {
            key: "/",
            icon: <PieChartOutlined />,
            label: <Link to="/">Dashboard</Link>,
          },
          {
            key: "/companies",
            icon: <TeamOutlined />,
            label: <Link to="/companies">Companies</Link>,
          },
          {
            key: "/kanban",
            icon: <ProjectOutlined />,
            label: <Link to="/kanban">Kanban</Link>,
          },
          {
            key: "/calendar",
            icon: <CalendarOutlined />,
            label: <Link to="/calendar">Calendar</Link>,
          },
        ]}
      />
    </Sider>
  );
}
