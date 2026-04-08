import React, { useState, useEffect } from 'react'
import './Orders.css'
import { toast } from "react-toastify"
import axios from 'axios'
import { assets } from '../../assets/assets'

const Orders = ({ url }) => {

  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    const response = await axios.get(url + "/api/order/list");

    if (response.data.success) {
      console.log("Orders from DB:", response.data.data); // 🔎 CHECK THIS
      setOrders(response.data.data);
    }
    else {
      toast.error("Error fetching orders");
    }
  }
  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;

    const response = await axios.post(url + "/api/order/status", {
      orderId: orderId,
      ststus: newStatus
    });

    if (response.data.success) {

      // update UI immediately
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order._id === orderId
            ? { ...order, ststus: newStatus }
            : order
        )
      );

      toast.success("Status updated");

    } else {
      toast.error("Status update failed");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [])

  return (
    <div className='order-page'>
      <h3>Order Page</h3>

      <div className="order-list">

        {orders.map((order, index) => {
          return (
            <div key={order._id} className="order-item">

              <img src={assets.parcel_icon} alt="" />

              <div>
                <p className='order-item-food'>
                  {order.items.map((item, i) => {
                    if (i === order.items.length - 1) {
                      return item.name + " x " + item.quantity
                    }
                    else {
                      return item.name + " x " + item.quantity + ", "
                    }
                  })}
                </p>
                <p className='order-item-name'>{order.address.firstName + " " + order.address.lastName}</p>
                <div className="order-item-address">
                  <p>{order.address.street + "," + order.address.city + "," + order.address.state + "," + order.address.zipcode + "," + order.address.country}</p>


                </div>
                <p className='order-item-phone'>{order.address.phone}</p>
              </div>
              <p>Items : {order.items.length}</p>
              <p>${order.amount}</p>
              <select
                defaultValue={order.ststus || "Food Processing"}
                onChange={(event) => statusHandler(event, order._id)}
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>

            </div>
          )
        })}

      </div>
    </div>
  )
}

export default Orders