const withTax = (rate) => (price) => price * (1 + rate);

const withVat = withTax(0.2);
withVat(100); // 120
