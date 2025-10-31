// src/components/layout/LayoutWrapper.tsx
import React, { JSX } from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import AppHeader from "./Header";
 
const { Content } = Layout;

export default function LayoutWrapper(): JSX.Element {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sidebar />
      <Layout>
        <AppHeader />
        <Content style={{  padding: 16 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
