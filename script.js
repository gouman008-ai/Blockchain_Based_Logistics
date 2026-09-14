/* =====================================================
   GLOBAL VARIABLES
===================================================== */

let currentRole = "Manufacturer";

let transactionCounter = 342;


/* =====================================================
   LOGIN
===================================================== */

function login() {

    const role = document.getElementById("loginRole").value;

    currentRole = role;

    document.getElementById("loginPage").classList.add("hidden");

    document.getElementById("app").classList.remove("hidden");

    document.getElementById("currentRole").textContent = role;

    showPage("dashboard");

    showToast(
        "success",
        "Welcome! Logged in as " + role
    );
}


/* =====================================================
   LOGOUT
===================================================== */

function logout() {

    document.getElementById("app").classList.add("hidden");

    document.getElementById("loginPage").classList.remove("hidden");

    showToast(
        "success",
        "You have been logged out."
    );
}


/* =====================================================
   PAGE NAVIGATION
===================================================== */

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {

        page.classList.remove("active-page");

    });


    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active-page");

    }


    const menuItems = document.querySelectorAll(".menu-item");

    menuItems.forEach(function(item) {

        item.classList.remove("active");

    });


    menuItems.forEach(function(item) {

        const onclickValue = item.getAttribute("onclick");

        if (
            onclickValue &&
            onclickValue.includes("'" + pageId + "'")
        ) {

            item.classList.add("active");

        }

    });


    const titles = {

        dashboard: [
            "Dashboard",
            "Overview of your logistics network"
        ],

        manufacturer: [
            "Manufacturer",
            "Register products on the blockchain"
        ],

        warehouse: [
            "Warehouse",
            "Manage inventory and warehouse updates"
        ],

        transport: [
            "Transportation",
            "Track shipments and update delivery status"
        ],

        retailer: [
            "Retailer",
            "Verify and receive shipments"
        ],

        customer: [
            "Customer Tracking",
            "Track products using blockchain history"
        ],

        history: [
            "Blockchain History",
            "View verified blockchain transactions"
        ],

        admin: [
            "Administrator",
            "Manage participants and network status"
        ]

    };


    if (titles[pageId]) {

        document.getElementById("pageTitle").textContent =
            titles[pageId][0];

        document.getElementById("pageSubtitle").textContent =
            titles[pageId][1];

    }


    closeSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================================
   SIDEBAR MOBILE
===================================================== */

function toggleSidebar() {

    document.querySelector(".sidebar").classList.toggle("open");

}


function closeSidebar() {

    document.querySelector(".sidebar").classList.remove("open");

}


/* =====================================================
   GENERATE TRANSACTION ID
===================================================== */

function generateTransactionId() {

    transactionCounter++;

    const randomPart =
        Math.random()
        .toString(16)
        .substring(2, 8)
        .toUpperCase();

    return "TXN-" + randomPart;

}


/* =====================================================
   REGISTER PRODUCT
===================================================== */

function registerProduct(event) {

    event.preventDefault();


    const productId =
        document.getElementById("productId").value;

    const productName =
        document.getElementById("productName").value;

    const batchNumber =
        document.getElementById("batchNumber").value;

    const manufacturingDate =
        document.getElementById("manufacturingDate").value;

    const owner =
        document.getElementById("owner").value;


    const transactionId =
        generateTransactionId();


    /*
       This is currently a FRONTEND DEMO.

       Later:

       fetch("/api/products", {
           method: "POST",
           ...
       })

       will be used to send this information
       to your teammate's backend.
    */


    const transactionBox =
        document.getElementById("productTransaction");


    transactionBox.innerHTML = `

        <div class="transaction-result">

            <h3>
                ✓ Product Registered Successfully
            </h3>

            <div class="transaction-row">

                <span>Transaction ID</span>

                <span class="transaction-id">
                    ${transactionId}
                </span>

            </div>


            <div class="transaction-row">

                <span>Product ID</span>

                <span>
                    ${productId}
                </span>

            </div>


            <div class="transaction-row">

                <span>Product Name</span>

                <span>
                    ${productName}
                </span>

            </div>


            <div class="transaction-row">

                <span>Batch Number</span>

                <span>
                    ${batchNumber}
                </span>

            </div>


            <div class="transaction-row">

                <span>Owner</span>

                <span>
                    ${owner}
                </span>

            </div>


            <div class="transaction-row">

                <span>Blockchain Status</span>

                <span style="color:#15803d;">
                    Verified
                </span>

            </div>

        </div>

    `;


    /*
       Add product to table
    */

    const table =
        document.getElementById("productTable");


    const row =
        document.createElement("tr");


    row.innerHTML = `

        <td>${productId}</td>

        <td>${productName}</td>

        <td>${batchNumber}</td>

        <td>${formatDate(manufacturingDate)}</td>

        <td>${owner}</td>

        <td>

            <span class="badge success">
                Blockchain Verified
            </span>

        </td>

    `;


    table.appendChild(row);


    /*
       Update dashboard statistics
    */

    const totalProducts =
        document.getElementById("totalProducts");


    totalProducts.textContent =
        parseInt(totalProducts.textContent) + 1;


    /*
       Show notification
    */

    showToast(
        "success",
        "Product registered successfully!"
    );


    /*
       Add transaction to history
    */

    addTransactionToHistory(
        transactionId,
        productId,
        "RegisterProduct",
        "Manufacturer"
    );


    document
        .getElementById("productForm")
        .reset();

}


/* =====================================================
   WAREHOUSE RECEIVE
===================================================== */

function receiveProduct(event) {

    event.preventDefault();


    const productId =
        document.getElementById("warehouseProductId").value;

    const location =
        document.getElementById("storageLocation").value;

    const condition =
        document.getElementById("productCondition").value;


    const transactionId =
        generateTransactionId();


    showToast(
        "success",
        "Warehouse update recorded on blockchain!"
    );


    addTransactionToHistory(
        transactionId,
        productId,
        "WarehouseReceive",
        "Warehouse"
    );


    alert(

        "Warehouse Update Successful\n\n" +

        "Product ID: " + productId + "\n" +

        "Storage Location: " + location + "\n" +

        "Condition: " + condition + "\n\n" +

        "Transaction ID: " + transactionId

    );


    event.target.reset();

}


/* =====================================================
   CREATE SHIPMENT
===================================================== */

function createShipment(event) {

    event.preventDefault();


    const shipmentId =
        document.getElementById("shipmentId").value;

    const productId =
        document.getElementById("shipmentProductId").value;

    const from =
        document.getElementById("shipmentFrom").value;

    const to =
        document.getElementById("shipmentTo").value;

    const vehicle =
        document.getElementById("vehicleNumber").value;


    const transactionId =
        generateTransactionId();


    showToast(
        "success",
        "Shipment created successfully!"
    );


    addTransactionToHistory(
        transactionId,
        productId,
        "CreateShipment",
        "Transport"
    );


    alert(

        "Shipment Created Successfully\n\n" +

        "Shipment ID: " + shipmentId + "\n" +

        "Product ID: " + productId + "\n" +

        "From: " + from + "\n" +

        "To: " + to + "\n" +

        "Vehicle: " + vehicle + "\n\n" +

        "Transaction ID: " + transactionId

    );


    event.target.reset();

}


/* =====================================================
   UPDATE SHIPMENT
===================================================== */

function updateShipment(event) {

    event.preventDefault();


    const shipmentId =
        document.getElementById("updateShipmentId").value;

    const location =
        document.getElementById("currentLocation").value;

    const status =
        document.getElementById("shipmentStatus").value;

    const eta =
        document.getElementById("eta").value;


    const transactionId =
        generateTransactionId();


    showToast(
        "success",
        "Shipment location updated!"
    );


    addTransactionToHistory(
        transactionId,
        shipmentId,
        "LocationUpdate",
        "Transport"
    );


    alert(

        "Shipment Updated Successfully\n\n" +

        "Shipment ID: " + shipmentId + "\n" +

        "Current Location: " + location + "\n" +

        "Status: " + status + "\n" +

        "ETA: " + eta + "\n\n" +

        "Transaction ID: " + transactionId

    );


    event.target.reset();

}


/* =====================================================
   RETAILER VERIFY SHIPMENT
===================================================== */

function verifyShipment(event) {

    event.preventDefault();


    const shipmentId =
        document.getElementById("retailerShipmentId").value;


    const result =
        document.getElementById("verificationResult");


    result.innerHTML = `

        <div class="verification-result">

            <h3>
                ✓ Blockchain Record Verified
            </h3>

            <p>
                Shipment <strong>${shipmentId}</strong>
                has a valid blockchain history.
            </p>

            <br>

            <p>
                Product authenticity verified.
            </p>

        </div>

    `;


    showToast(
        "success",
        "Shipment blockchain record verified!"
    );

}


/* =====================================================
   RETAILER RECEIVE SHIPMENT
===================================================== */

function receiveShipment(event) {

    event.preventDefault();


    const shipmentId =
        document.getElementById("receiveShipmentId").value;

    const condition =
        document.getElementById("receivingCondition").value;


    const transactionId =
        generateTransactionId();


    showToast(
        "success",
        "Shipment received successfully!"
    );


    addTransactionToHistory(
        transactionId,
        shipmentId,
        "DeliveryConfirmation",
        "Retailer"
    );


    alert(

        "Shipment Received\n\n" +

        "Shipment ID: " + shipmentId + "\n" +

        "Condition: " + condition + "\n\n" +

        "Blockchain Transaction: " +
        transactionId

    );


    event.target.reset();

}


/* =====================================================
   FILL RECEIVE SHIPMENT
===================================================== */

function fillReceiveShipment(shipmentId) {

    document.getElementById("receiveShipmentId").value =
        shipmentId;


    document
        .getElementById("receiveShipmentId")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


    showToast(
        "success",
        "Shipment ID selected."
    );

}


/* =====================================================
   CUSTOMER TRACKING
===================================================== */

function trackProduct() {

    const productId =
        document.getElementById("trackingId").value.trim();


    if (productId === "") {

        showToast(
            "error",
            "Please enter a Product ID."
        );

        return;

    }


    const result =
        document.getElementById("trackingResult");


    result.innerHTML = `

        <div class="product-overview">

            <div class="product-header">

                <div class="product-title">

                    <div class="product-image">
                        📦
                    </div>

                    <div>

                        <h2>Smart Watch</h2>

                        <p>
                            Product ID: ${productId}
                        </p>

                    </div>

                </div>


                <span class="badge success">
                    ✓ Authentic
                </span>

            </div>


            <div class="product-info-grid">

                <div class="info-box">

                    <span>Batch Number</span>

                    <strong>
                        BATCH-001
                    </strong>

                </div>


                <div class="info-box">

                    <span>Manufacturer</span>

                    <strong>
                        ABC Manufacturing
                    </strong>

                </div>


                <div class="info-box">

                    <span>Current Owner</span>

                    <strong>
                        Retailer
                    </strong>

                </div>


                <div class="info-box">

                    <span>Current Status</span>

                    <strong>
                        Delivered
                    </strong>

                </div>

            </div>

        </div>


        <div class="timeline-card">

            <div class="card-header">

                <div>

                    <h2>Product Journey</h2>

                    <p>
                        Complete blockchain-recorded history
                    </p>

                </div>

            </div>


            <div class="timeline">


                <!-- Manufacturer -->

                <div class="timeline-item">

                    <div class="timeline-dot">
                        🏭
                    </div>

                    <div class="timeline-content">

                        <h3>
                            Product Manufactured
                        </h3>

                        <p>
                            Product was manufactured and registered
                            by ABC Manufacturing.
                        </p>

                        <small>
                            12 Sep 2026 • Blockchain Verified
                        </small>

                    </div>

                </div>


                <!-- Warehouse -->

                <div class="timeline-item">

                    <div class="timeline-dot">
                        📦
                    </div>

                    <div class="timeline-content">

                        <h3>
                            Received at Warehouse
                        </h3>

                        <p>
                            Product stored at Chennai Warehouse,
                            Rack A-12.
                        </p>

                        <small>
                            12 Sep 2026 • Blockchain Verified
                        </small>

                    </div>

                </div>


                <!-- Transport -->

                <div class="timeline-item">

                    <div class="timeline-dot">
                        🚚
                    </div>

                    <div class="timeline-content">

                        <h3>
                            Transportation Started
                        </h3>

                        <p>
                            Shipment transported from Chennai
                            towards Bangalore.
                        </p>

                        <small>
                            12 Sep 2026 • Blockchain Verified
                        </small>

                    </div>

                </div>


                <!-- Retailer -->

                <div class="timeline-item">

                    <div class="timeline-dot">
                        🏪
                    </div>

                    <div class="timeline-content">

                        <h3>
                            Retailer Received Product
                        </h3>

                        <p>
                            Retailer verified the blockchain record
                            and received the product.
                        </p>

                        <small>
                            13 Sep 2026 • Blockchain Verified
                        </small>

                    </div>

                </div>


                <!-- Customer -->

                <div class="timeline-item">

                    <div class="timeline-dot">
                        👤
                    </div>

                    <div class="timeline-content">

                        <h3>
                            Customer Delivery
                        </h3>

                        <p>
                            Product delivered to customer after
                            authenticity verification.
                        </p>

                        <small>
                            14 Sep 2026 • Blockchain Verified
                        </small>

                    </div>

                </div>


            </div>

        </div>

    `;


    showToast(
        "success",
        "Product history loaded."
    );

}


/* =====================================================
   ADD TRANSACTION TO HISTORY
===================================================== */

function addTransactionToHistory(
    transactionId,
    productId,
    functionName,
    participant
) {

    const table =
        document.getElementById("historyTable");


    if (!table) {
        return;
    }


    const row =
        document.createElement("tr");


    const now =
        new Date();


    const timestamp =
        now.toLocaleDateString() +
        " " +
        now.toLocaleTimeString();


    row.innerHTML = `

        <td class="transaction-id">
            ${transactionId}
        </td>

        <td>
            ${productId}
        </td>

        <td>
            ${functionName}
        </td>

        <td>
            ${participant}
        </td>

        <td>
            ${timestamp}
        </td>

        <td>
            #000${transactionCounter}
        </td>

        <td>

            <span class="badge success">
                Verified
            </span>

        </td>

    `;


    table.insertBefore(
        row,
        table.firstChild
    );


    const transactionCount =
        document.getElementById("transactionCount");


    if (transactionCount) {

        transactionCount.textContent =
            parseInt(transactionCount.textContent) + 1;

    }

}


/* =====================================================
   FORMAT DATE
===================================================== */

function formatDate(dateString) {

    if (!dateString) {
        return "";
    }


    const date =
        new Date(dateString);


    return date.toLocaleDateString(
        "en-GB"
    );

}


/* =====================================================
   TOAST NOTIFICATION
===================================================== */

function showToast(type, message) {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");

    const toastIcon =
        document.getElementById("toastIcon");


    toastMessage.textContent =
        message;


    if (type === "success") {

        toastIcon.textContent = "✓";

    } else {

        toastIcon.textContent = "⚠";

    }


    toast.classList.add("show");


    setTimeout(function() {

        toast.classList.remove("show");

    }, 3000);

}


/* =====================================================
   INITIAL SETUP
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        /*
           Set today's date as default
           for manufacturing date.
        */

        const dateInput =
            document.getElementById(
                "manufacturingDate"
            );


        if (dateInput) {

            const today =
                new Date()
                .toISOString()
                .split("T")[0];


            dateInput.value = today;

        }

    }
);