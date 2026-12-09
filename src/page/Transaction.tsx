import TransactionTable from "../component/TransactionTable";
import { FaPlus } from "react-icons/fa";

const Transaction = () => {
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-2xl font-bold"> Transactions </h1>
          <p className="text-sm">
            Manage and track your recent financial activity
          </p>
        </div>

        <button className="h-12 w-12 sm:h-auto sm:w-auto flex items-center justify-center sm:justify-between sm:gap-4 text-lg sm:text-base font-bold sm:px-4 sm:py-2 bg-primary hover:bg-primary-hover text-white rounded-full sm:rounded-lg sm:tracking-wider">
          <FaPlus />

          <span className="hidden sm:block"> Add Transaction </span>
        </button>
      </div>

      <TransactionTable />
    </div>
  );
};

export default Transaction;
