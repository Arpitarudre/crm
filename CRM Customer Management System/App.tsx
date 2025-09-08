import React, { useState } from "react";
import { Customer } from "./types/customer";
import { CustomerList } from "./components/CustomerList";
import { mockCustomers } from "./data/mockCustomers";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

export default function App() {
  const [customers, setCustomers] =
    useState<Customer[]>(mockCustomers);

  const generateId = () => {
    return Math.random().toString(36).substr(2, 9);
  };

  const handleAddCustomer = (
    customerData: Omit<Customer, "id">,
  ) => {
    const newCustomer: Customer = {
      ...customerData,
      id: generateId(),
    };

    setCustomers((prev) => [...prev, newCustomer]);
    toast.success(
      `Customer ${newCustomer.name} has been added successfully!`,
    );
  };

  const handleUpdateCustomer = (updatedCustomer: Customer) => {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === updatedCustomer.id
          ? updatedCustomer
          : customer,
      ),
    );
    toast.success(
      `Customer ${updatedCustomer.name} has been updated!`,
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <CustomerList
          customers={customers}
          onAddCustomer={handleAddCustomer}
          onUpdateCustomer={handleUpdateCustomer}
        />
      </div>
      <Toaster position="top-right" />
    </div>
  );
}