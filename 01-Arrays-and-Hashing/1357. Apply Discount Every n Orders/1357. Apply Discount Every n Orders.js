1var Cashier = function (n, discount, products, prices) {
2    this.n = n;
3    this.discount = discount;
4    this.customId = 0;
5    this.price = {};
6
7    for (let i = 0; i < products.length; i++) {
8        this.price[products[i]] = prices[i];
9    }
10};
11
12Cashier.prototype.getBill = function (product, amount) {
13    this.customId++;
14    let payment = 0.0;
15
16    for (let i = 0; i < product.length; i++) {
17        payment += this.price[product[i]] * amount[i];
18    }
19
20    if (this.customId % this.n === 0) {
21        payment -= (payment * this.discount) / 100.0;
22    }
23
24    return payment;
25};