# 🔗 LogiChain – Blockchain-Based Logistics Management System

<p align="center">
  <strong>A Smart, Transparent and Secure Logistics Management Platform</strong>
</p>

## 📌 Project Overview

**LogiChain** is a web-based Blockchain-Based Logistics Management System designed to improve transparency, security, and traceability throughout the supply chain.

Traditional logistics systems often face challenges such as shipment delays, lack of transparency, fragmented information, document fraud, and difficulty tracking products across multiple stages.

LogiChain aims to address these challenges by providing a unified platform where manufacturers, warehouses, transportation companies, retailers, and customers can manage and monitor product movement.

The proposed system uses **Hyperledger Fabric** as its enterprise blockchain platform to support secure transactions, product verification, and reliable supply chain tracking.

## 🎯 Project Objectives

- Provide end-to-end product traceability.
- Improve transparency among supply chain participants.
- Maintain reliable shipment and transaction records.
- Simplify product registration and shipment management.
- Enable customers to track product journeys.
- Reduce the possibility of counterfeit products and fraudulent records.
- Improve coordination between logistics stakeholders.

## ✨ Key Features

### 1. 📊 Dashboard
- Overview of logistics activities.
- Product and shipment statistics.
- Transaction summary.
- Quick access to major operations.

### 2. 🏭 Manufacturer Module
- Register newly manufactured products.
- Enter product ID, name, batch number, and manufacturing date.
- View registered product information.
- Generate transaction reference IDs.

### 3. 🏢 Warehouse Module
- Manage incoming products.
- Update warehouse information.
- Record product storage details.
- Monitor inventory movement.

### 4. 🚚 Transportation Module
- Create and manage shipments.
- Update shipment locations.
- Monitor transportation progress.
- Update delivery status and estimated arrival information.

### 5. 🏪 Retailer Module
- Verify incoming shipments.
- Receive products.
- Confirm delivery conditions.
- Maintain shipment-related records.

### 6. 👤 Customer Tracking Module
- Track products using a unique Product ID.
- View product information.
- Follow the product journey from manufacturer to customer.
- Check shipment stages and delivery information.

### 7. 🔗 Blockchain History
- Display logistics transaction information.
- Maintain a transaction history interface.
- Provide visibility into product movement across supply chain stages.

### 8. ⚙️ Administrator Module
- Access the administration dashboard.
- View logistics network information.
- Manage the overall logistics workflow interface.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and user interface |
| JavaScript | Frontend functionality and interactions |
| Hyperledger Fabric | Proposed permissioned blockchain platform |
| Git & GitHub | Version control and project hosting |

## 📂 Project Structure

```text
Blockchain_Based_Logistics/
│
├── index.html       # Main website structure
├── style.css        # Website styling and layout
├── script.js        # JavaScript functionality
└── README.md        # Project documentation
```

## 🚀 Getting Started

Follow these steps to run the project on your local computer.

### Prerequisites

- A modern web browser (Google Chrome, Microsoft Edge, Firefox).
- A code editor such as Visual Studio Code.
- Git (optional, for cloning the repository).

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/gouman008-ai/Blockchain_Based_Logistics.git
```

**Step 2: Open the project folder**

```bash
cd Blockchain_Based_Logistics
```

**Step 3: Open the project**

Open `index.html` directly in your browser, or use the Live Server extension in Visual Studio Code.

**Step 4: Explore the application**

Select a role from the login interface and explore the available dashboard modules.

No additional package installation is required for the current frontend version.

## 🔄 System Workflow

The proposed logistics workflow follows these stages:

1. **Manufacturing:** Products are created and registered.
2. **Warehouse:** Products are received and stored.
3. **Transportation:** Shipments are created and their movement is updated.
4. **Retailer:** Products are received and verified.
5. **Customer:** Customers track products and verify their journey.

Each stage is intended to generate a transaction that can be recorded and verified through the blockchain network.

## 🏗️ Proposed Blockchain Architecture

The planned blockchain implementation uses **Hyperledger Fabric**, a permissioned blockchain framework designed for enterprise applications.

Major components include:

- Hyperledger Fabric Organizations
- Peer Nodes
- Certificate Authority (CA)
- Membership Service Provider (MSP)
- Chaincode (Smart Contracts)
- Ordering Service
- Distributed Ledger

These components are intended to support secure communication, transaction validation, identity management, and reliable logistics records.

## 🔮 Future Enhancements

- Integrate the frontend with a Node.js and Express.js backend.
- Connect the application to a live Hyperledger Fabric network.
- Implement smart contracts for logistics transactions.
- Add secure user authentication and role-based authorization.
- Store product and shipment records on the blockchain.
- Integrate real-time GPS shipment tracking.
- Implement QR code-based product verification.
- Add automated notifications for shipment updates.
- Develop a complete transaction verification system.

## ⚠️ Current Project Status

The current repository contains the frontend implementation built using HTML, CSS, and JavaScript.

Some transaction IDs, dashboard statistics, and tracking information are generated or displayed as frontend demonstration data.

**The current version is not yet connected to a live Hyperledger Fabric blockchain network or production backend.** Actual blockchain transaction validation and permanent distributed-ledger storage require the planned backend and Fabric integration.

## 👨‍💻 Project Contributors

**Frontend Development, UI/UX Design & Integration**

Goutham Senthilkumar

GitHub: [@gouman008-ai](https://github.com/gouman008-ai)

**Backend Development & Blockchain Integration**

Project teammate

## 📌 Repository

GitHub Repository:

https://github.com/gouman008-ai/Blockchain_Based_Logistics

---

<p align="center">
  <strong>LogiChain – Building a More Transparent and Trustworthy Supply Chain.</strong>
</p>
