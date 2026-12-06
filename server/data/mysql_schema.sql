-- ========================================================
-- GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY
-- Relational Database Schema (MySQL 5.7+ / 8.0+)
-- ========================================================

CREATE DATABASE IF NOT EXISTS goldenkey_db;
USE goldenkey_db;

-- 1. Users Table (Admin & Staff)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager', 'engineer') DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert Default Master Administrator (Password: admin123)
INSERT INTO users (name, email, password, role)
VALUES ('GoldenKey Administrator', 'admin@goldenkey.com', '$2a$10$w8Tf0bU3y1yZ6nK2.bFh/.Z5oQ2Q6aZ6u7c6X7y8Z9a0b1c2d3e4f', 'admin')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 2. Projects & Tenders Table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category ENUM('solar', 'construction', 'govt') NOT NULL,
    client_type ENUM('Government', 'Commercial', 'Residential', 'Industrial') DEFAULT 'Government',
    department VARCHAR(200) DEFAULT NULL,
    tender_number VARCHAR(100) DEFAULT NULL,
    location VARCHAR(200) NOT NULL,
    capacity_or_area VARCHAR(150) NOT NULL,
    budget VARCHAR(100) DEFAULT NULL,
    completion_date DATE DEFAULT NULL,
    status ENUM('Completed', 'Ongoing', 'Under Tender') DEFAULT 'Ongoing',
    image_url TEXT,
    description TEXT NOT NULL,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample Projects Data
INSERT INTO projects (title, category, client_type, department, tender_number, location, capacity_or_area, budget, status, is_featured, description)
VALUES 
('500 kWp Grid-Tied Solar Plant for District Collectorate', 'solar', 'Government', 'Public Works Department (PWD)', 'PWD/SOLAR/2024/T-118', 'Central Administrative Zone', '500 kWp Rooftop & Carport', '₹ 2.85 Crores', 'Completed', TRUE, 'Turnkey EPC solar installation covering 4 administrative buildings with bi-directional net-metering and cloud SCADA monitoring.'),
('Multi-Speciality District Government Hospital Complex', 'govt', 'Government', 'Health & Family Welfare Engineering Wing', 'HFW/INFRA/2023/WB-450', 'North District Medical Hub', '1,20,000 sq.ft Built-up Area', '₹ 18.5 Crores', 'Completed', TRUE, 'Constructed 4-storey hospital block with state-of-the-art seismic compliance, emergency trauma center, and oxygen plant foundation.'),
('1.2 MW Industrial Rooftop Solar for Synergy Logistics Park', 'solar', 'Commercial', 'Industrial EPC Division', 'COMM/SOLAR/2024/09', 'State Industrial Corridor', '1.2 MWp Mono PERC', '₹ 5.20 Crores', 'Completed', TRUE, 'Designed, engineered, and commissioned 1.2 MW high-efficiency Tier-1 solar array reducing logistics park grid dependency by 68%.'),
('Municipal 4-Lane Arterial Flyover & Approach Roads', 'govt', 'Government', 'Municipal Corporation & Road Development Agency', 'MC/ROADS/2023/FL-12', 'Ring Road Junction', '1.85 km Elevated Corridor', '₹ 34.0 Crores', 'Ongoing', FALSE, 'Heavy civil engineering project featuring prestressed concrete girders, reinforced earth walls, stormwater drainage, and smart lighting.');

-- 3. Customer & Tender Inquiries (CRM Pipeline)
CREATE TABLE IF NOT EXISTS inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    division ENUM('Solar Energy', 'Civil Construction', 'Govt Tender Inquiry') NOT NULL,
    project_type VARCHAR(150) DEFAULT 'General Consultation',
    estimated_budget VARCHAR(100) DEFAULT 'Not specified',
    roof_area_or_plot_size VARCHAR(100) DEFAULT 'Not specified',
    location VARCHAR(200) NOT NULL,
    message TEXT,
    status ENUM('New', 'Inspection Scheduled', 'Feasibility Review', 'Quotation Sent', 'Contract Won', 'Closed') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample Inquiries
INSERT INTO inquiries (name, email, phone, division, project_type, estimated_budget, roof_area_or_plot_size, location, message, status)
VALUES
('Rajesh Kumar Sharma', 'rajesh.sharma@gmail.com', '+91 98765 43210', 'Solar Energy', 'Residential Rooftop (PM Surya Ghar Subsidy)', '₹ 1,80,000', '650 sq.ft Terrace', 'Indira Nagar, Sector 4', 'Interested in 3kW on-grid solar system to claim Central Govt subsidy. Need site survey.', 'Inspection Scheduled'),
('Executive Engineer - PWD Div 3', 'ee-pwd-infra@gov.in', '+91 94251 12345', 'Govt Tender Inquiry', 'Government Civil Infrastructure & Solar Carports', '₹ 1.2 Crores', 'Collectorate Campus', 'District Headquarters', 'Pre-bid clarification regarding technical qualification criteria for Class-A civil contractor.', 'Feasibility Review');
