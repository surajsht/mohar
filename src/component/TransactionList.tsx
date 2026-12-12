import MockExpenses from "../mocks/MockExpenses";
import FormatAmount from "../utils/format";
import { HiDotsHorizontal } from "react-icons/hi";
import EditTransactionPopup from "./EditTransactionPopup";
import { useState } from "react";
import { type ExpenseRecord } from "../mocks/MockExpenses";
import useBodyScrollLock from "../hook/useBodyScrollLock";

const TransactionList = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingExpense, setEditingExpense] = useState<ExpenseRecord | null>(
    null,
  );

  useBodyScrollLock(isModalOpen);

  const openEditingPopup = (expenseDetail: ExpenseRecord) => {
    setIsEditing(true);
    setEditingExpense(expenseDetail);
    setIsModalOpen(true);
  };

  const closeEditingPopup = () => {
    setIsEditing(false);
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="hidden lg:block bg-card border border-line rounded-lg">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line text-muted text-sm">
              <th className="px-6 py-4 font-normal"> Transaction </th>
              <th className="px-6 py-4 font-normal"> Category </th>
              <th className="px-6 py-4 font-normal"> Status </th>
              <th className="px-6 py-4 font-normal"> Date </th>
              <th className="px-6 py-4 font-normal"> Amount </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>

          <tbody>
            {MockExpenses.map((expense) => {
              return (
                <tr key={expense.id} className="border-b border-line">
                  <td className="px-6 py-4"> {expense.name} </td>
                  <td className="px-6 py-4">
                    <span className="border border-line px-2 py-1 rounded-full">
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`${
                        expense.amount > 0 ? "text-income" : "text-danger"
                      }`}
                    >
                      {expense.amount > 0 ? "Income" : "Expense"}
                    </span>
                  </td>
                  <td className="px-6 py-4"> {expense.date} </td>
                  <td
                    className={`px-6 py-4 ${
                      expense.amount > 0 ? "text-income" : "text-danger"
                    }`}
                  >
                    {FormatAmount(expense.amount)}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => openEditingPopup(expense)}
                    >
                      <HiDotsHorizontal />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden">
        <ul className="space-y-2">
          {MockExpenses.map((expense) => {
            return (
              <li
                key={expense.id}
                className="flex items-center justify-between gap-3 bg-card border border-line px-3 py-4 rounded-lg sm:px-5 sm:py-4 cursor-pointer"
                onClick={() => openEditingPopup(expense)}
              >
                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-semibold text-sm sm:text-lg">
                    {expense.name}
                  </h2>

                  <div className="text-muted mt-1 flex flex-wrap items-center gap-2 text-sm">
                    <span className="">{expense.category}</span>
                    <span className="h-1 w-1 rounded-full bg-black"></span>
                    <span>{expense.date}</span>
                  </div>
                </div>

                <span
                  className={`shrink-0 font-semibold sm:text-xl ${expense.amount > 0 ? "text-income" : "text-danger"}`}
                >
                  {FormatAmount(expense.amount)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {isEditing && (
        <EditTransactionPopup
          closePopup={closeEditingPopup}
          editingExpense={editingExpense}
        />
      )}
    </>
  );
};

export default TransactionList;
