import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

type EditTransactionPopupType = {
  closePopup: () => void;
};

const EditTransactionPopup = ({ closePopup }: EditTransactionPopupType) => {
  return (
    <div className="fixed inset-0 h-screen w-screen flex items-center justify-center">
      <div className="fixed inset-0 h-full w-full bg-sidebar/50 z-10"></div>

      <div className="w-[90%] md:max-w-[680px] bg-card rounded-xl z-20 py-8">
        <div className="flex justify-between gap-6 mb-6 pb-6 border-b-2 border-line px-6">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold"> Edit Transaction </h2>
            <p className="text-muted">Update the details of this transaction</p>
          </div>

          <button
            className="h-10 w-10 rounded-full bg-primary hover:bg-primary-hover text-white flex items-center justify-center"
            onClick={closePopup}
          >
            <IoClose size={24} />
          </button>
        </div>

        <div className="px-6 space-y-6 pb-6 mb-6 border-b-2 border-line">
          <div className="flex items-center gap-2">
            <button className="flex items-center justify-center gap-3 flex-1 border-2 border-line rounded-lg px-2 py-3 text-lg">
              <FiMinusCircle size={20} />
              Expense
            </button>

            <button className="flex items-center justify-center gap-3 flex-1 border-2 border-line rounded-lg px-2 py-3 text-lg">
              <FiPlusCircle size={20} />
              Income
            </button>
          </div>

          <form className="space-y-5 rounded-xl">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm font-medium text-muted">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full rounded-lg border border-line px-3 py-2 outline-none transition focus:border-primary focus:ring-3 focus:ring-primary"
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
              />
            </div>
          </form>
        </div>

        <div className="px-6 flex items-center justify-end gap-4">
          <button
            type="button"
            className="rounded-lg px-4 py-2 font-medium text-gray-700 transition hover:bg-sidebar hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-primary px-4 py-2 font-medium text-white transition hover:bg-primary-hover"
          >
            Save Change
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTransactionPopup;
