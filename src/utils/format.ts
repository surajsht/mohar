const FormatAmount = (num: number | string, showSign: boolean = true) => {
  const value = Number(num);

  const formattedAmount = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  const sign = value < 0 ? "-" : value > 0 ? "+" : "";

  return showSign ? `${sign}Rs.${formattedAmount}` : `Rs.${formattedAmount}`;
};

export default FormatAmount;
