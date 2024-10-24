import React from "react";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardCollection from "../components/DashboardCollection";
import DashboardCustomers from "../components/DashboardCustomers";
import DashboardOrders from "../components/DashboardOrders";
import DashboardProduct from "../components/DashboardProduct";
import DashboardSellers from "../components/DashboardSellers";
import DashboardSettings from "../components/DashboardSettings";
import DashboardCategory from "../components/DashboardCategory";
import AddProduct from "../components/AddProduct";
import DashboardProductDetails from "../components/DashboardProductDetails";
import AddCategory from "../components/AddCategory";

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [tab, setTab] = useState("collection");

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get("tab");

    if (!tabFromUrl && location.pathname === "/Dashboard") {
      navigate("/Dashboard?tab=collection", { replace: true });
      setTab("collection");
    } else if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search, location.pathname, navigate]);

  return (
    <div className="p-5 flex bg-[#ECECEC]">
      <DashboardSidebar />

      {tab === "products" && <DashboardProduct />}
      {tab === "category" && <DashboardCategory />}
      {tab === "orders" && <DashboardOrders />}
      {tab === "customers" && <DashboardCustomers />}
      {tab === "collection" && <DashboardCollection />}
      {tab === "sellers" && <DashboardSellers />}
      {tab === "settings" && <DashboardSettings />}
      {tab === "addproduct" && <AddProduct />}
      {tab === "addcategory" && <AddCategory />}
      {tab === "productdetail" && <DashboardProductDetails />}
    </div>
  );
};

export default Dashboard;
