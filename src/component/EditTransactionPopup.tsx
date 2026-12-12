import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { type ExpenseRecord } from "../mocks/MockExpenses";
import { useState } from "react";
import useOutsideClick from "../hook/useOutsideClick";

type EditTransactionPopupType = {
  closePopup: () => void;
  editingExpense: ExpenseRecord | null;
};

const EditTransactionPopup = ({
  closePopup,
  editingExpense,
}: EditTransactionPopupType) => {
  const [name, setName] = useState<string>(editingExpense?.name ?? "");
  const [amount, setAmount] = useState<number>(editingExpense?.amount ?? 0);
  const [category, setCategory] = useState<string>(
    editingExpense?.category ?? "",
  );
  const [date, setDate] = useState<string>(editingExpense?.date ?? "");
  const [isIncome, setIsIncome] = useState<boolean>(
    (editingExpense?.amount ?? 0) > 0,
  );

  const ref = useOutsideClick(closePopup);

  const buttonBg = {
    income: "bg-page text-income border-income",
    expense: "bg-page text-danger border-danger",
  };

  const handleTransactionType = (transactionType: string) => {
    transactionType === "income" ? setIsIncome(true) : setIsIncome(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-sidebar/50">
      <div
        className="z-20 w-[90%] md:max-w-[680px] max-h-[90dvh] overflow-y-auto no-scrollbar bg-card rounded-xl py-4 md:py-8"
        ref={ref}
      >
        <div className="flex justify-between gap-3 md:gap-6 mb-4 pb-4 md:mb-6 md:pb-6 border-b-2 border-line px-3 md:px-6">
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-semibold leading-tight">
              Edit Transaction
            </h2>
            <p className="text-muted">Update the details of this transaction</p>
          </div>

          <button
            className="h-10 w-10 rounded-full bg-primary hover:bg-primary-hover text-white flex items-center justify-center"
            onClick={closePopup}
          >
            <IoClose size={24} />
          </button>
        </div>

        <div className="px-3 md:px-6 space-y-6 pb-4 mb-4 md:pb-6 md:mb-6 border-b-2 border-line">
          <div className="flex items-center gap-2">
            <button
              className={`flex items-center justify-center gap-3 flex-1 border-2 rounded-lg px-2 py-2 md:py-3 text-lg ${!isIncome ? buttonBg.expense : "border-line"} hover:bg-danger hover:text-white focus:ring-1 focus:ring-danger focus:border-danger focus:outline-none`}
              onClick={() => handleTransactionType("expense")}
            >
              <FiMinusCircle size={20} />
              Expense
            </button>

            <button
              className={`flex items-center justify-center gap-3 flex-1 border-2 rounded-lg px-2 py-2 md:py-3 text-lg ${isIncome ? buttonBg.income : "border-line"} hover:bg-income hover:text-white focus:ring-1 focus:ring-income focus:border-income focus:outline-none`}
              onClick={() => handleTransactionType("income")}
            >
              <FiPlusCircle size={20} />
              Income
            </button>
          </div>

          <form className="space-y-3 md:space-y-5 rounded-xl">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm font-medium text-muted">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full rounded-lg border border-line px-3 py-2 outline-none transition focus:border-primary focus:ring-3 focus:ring-primary"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="amount"
                className="text-sm font-medium text-muted"
              >
                Amount
              </label>

              <div className="flex items-center overflow-hidden rounded-lg border border-line transition focus-within:border-blue-600 focus-within:ring-3 focus-within:ring-primary">
                <span className="border-r border-line bg-gray-100 px-3 py-2 text-sm font-medium text-gray-600 select-none">
                  Rs.
                </span>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  className="w-full flex-1 border-0 px-3 py-2 text-sm outline-none"
                  value={Math.abs(amount)}
                  onChange={(e) => setAmount(parseInt(e.target.value))}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="category"
                className="text-sm font-medium text-muted"
              >
                Category
              </label>
              <input
                type="text"
                id="category"
                name="category"
                className="w-full rounded-lg border border-line px-3 py-2 outline-none transition focus:border-primary focus:ring-3 focus:ring-primary"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="date" className="text-sm font-medium text-muted">
                Date
              </label>
              <input
                type="date"
                id="date"
                name="date"
                className="w-full rounded-lg border border-line px-3 py-2 outline-none transition focus:border-primary focus:ring-3 focus:ring-primary"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </form>
        </div>

        <div className="px-3 md:px-6 flex flex-col-reverse sm:flex-row sm:justify-between gap-3">
          <button
            type="button"
            className="rounded-lg border border-danger/40 px-4 py-2 font-medium text-danger transition hover:bg-danger hover:text-white"
          >
            Delete
          </button>

          <div className="flex items-center flex-row-reverse sm:flex-row gap-3">
            <button
              type="button"
              className="flex-1 sm:flex-auto rounded-lg px-4 py-2 font-medium text-gray-700 transition hover:bg-sidebar hover:text-white"
              onClick={closePopup}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 sm:flex-auto rounded-lg bg-primary px-4 py-2 font-medium text-white transition hover:bg-primary-hover"
            >
              Save Change
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTransactionPopup;
