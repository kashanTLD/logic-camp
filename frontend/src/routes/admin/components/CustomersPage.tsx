import React from "react";
import AdminLayout from "../AdminLayout";
import Customers from "../../../common/Customers";

const CustomersPage: React.FC = () => {

  // Handle actions
  const handleDelete = (customerId: string) => {
    // Handle delete logic here
    console.log('Delete customer:', customerId);
  };

  const handleUpdateCustomer = (customerId: string, customerData: any) => {
    // Handle customer update logic here
    console.log('Update customer:', customerId, customerData);
    // You can add API calls here to update the customer in the backend
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <AdminLayout
      title="Customers"
      subtitle="Manage customer accounts and relationships"
      userName="Admin"
      notificationCount={2}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <Customers
        onDelete={handleDelete}
        onUpdateCustomer={handleUpdateCustomer}
        showActions={true}
      />
    </AdminLayout>
  );
};

export default CustomersPage;
