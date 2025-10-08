import './OrderHistory.css';
import { useEffect, useState } from 'react';
import { latestOrders } from "../../../client/src/Components/CategoryServiceApi/OrderService";

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                const response = await latestOrders();
                setOrders(response.data || []);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const formatItems = (items) => {
        if (!items || items.length === 0) return "No items";
        return items.map((item) => `${item.name || "N/A"} x ${item.quantity || 0}`).join(", ");
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const options = {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        };
        return new Date(dateString).toLocaleDateString("en-US", options);
    };

    if (loading) {
        return <div className="text-center py-4">Loading orders...</div>;
    }

    if (!orders || orders.length === 0) {
        return <div className="text-center py-4">No orders found</div>;
    }

    return (
        <div className="orders-history-container" >
            <h2 className="mb-2 text-light">All Orders</h2>

            <div className="table-responsive">
                <table className="table table-striped table-hover" >
                    <thead className="table-dark" >
                    <tr >
                        <th>Order Id</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Date</th>
                    </tr>
                    </thead>
                    <tbody>
                    {orders.map((order) => (
                        <tr key={order.orderId}>
                            <td className= "orders-table-data">{order.orderId || "N/A"}</td>
                            <td className= "orders-table-data">
                                {order.customerName || "Unknown"} <br />
                                <small className="text-muted">{order.phoneNumber || "N/A"}</small>
                            </td>
                            <td className= "orders-table-data">{formatItems(order.items)}</td>
                            <td className= "orders-table-data">₹{order.grandTotal ? order.grandTotal.toFixed(2) : "0.00"}</td>
                            <td className= "orders-table-data">{order.paymentMethod || "N/A"}</td>
                            <td className= "orders-table-data">
                                    <span
                                        className={`badge ${
                                            order.paymentDetails?.status === "COMPLETED"
                                                ? "bg-success"
                                                : "bg-warning text-dark"
                                        }`}
                                    >
                                        {order.paymentDetails?.status || "PENDING"}
                                    </span>
                            </td>
                            <td className= "orders-table-data">{formatDate(order.createdAt)}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderHistory;
