import MockExpenses from "../mocks/MockExpenses";
import FormatAmount from "../utils/format";

const TransactionTable = () => {
  return (
    <div>
      <ul className="space-y-4">
        {MockExpenses.map((expense) => {
          return (
            <li
              key={expense.id}
              className="flex items-center justify-between gap-3 bg-card border border-line px-3 py-4 rounded-lg sm:px-5 sm:py-4"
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
  );
};

export default TransactionTable;
