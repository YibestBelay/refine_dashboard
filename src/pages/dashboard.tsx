// src/pages/dashboard/index.tsx
import React, { JSX } from "react";
import { Card, Row, Col } from "antd";

export default function Dashboard(): JSX.Element {
  return (
    <div>
      
      
      <h1 style={{ marginBottom: 16}}>Welcome to your Admin Dashboard</h1>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8}>
          <Card title="Total Companies" bordered={false}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>128</div>
            <div style={{ color: "#6b7280" }}>Active companies</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={8}>
          <Card title="Open Deals" bordered={false}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>34</div>
            <div style={{ color: "#6b7280" }}>In pipeline</div>
          </Card>
        </Col>

        <Col xs={24} sm={24} md={8}>
        
          <Card title="Events Today" bordered={false}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>6</div>
            <div style={{ color: "#6b7280" }}>Meetings & calls</div>
          </Card>
        </Col>
      </Row>

      <div style={{ marginTop: 24 }}>
        <Card title="Recent Activity" bordered={false}>
          <p>No activity data yet — connect your API to see live data.</p>
        </Card>
      </div>
    </div>
    
  );
}
