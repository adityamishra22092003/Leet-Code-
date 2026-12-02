1var nthUglyNumber = function (n, a, b, c) {
2    // Precompute four LCMs so each evaluation of f(x) takes O(1) time.
3    const lab = lcm(a, b);
4    const lac = lcm(a, c);
5    const lbc = lcm(b, c);
6    const labc = lcm(lab, c);
7
8    // Binary search for the smallest x with f(x) >= n, the n-th ugly number.
9    let lo = 1;
10    let hi = 2000000000;
11    while (lo < hi) {
12        const mid = lo + Math.floor((hi - lo) / 2);
13        if (countUgly(mid, a, b, c, lab, lac, lbc, labc) >= n) {
14            hi = mid;
15        } else {
16            lo = mid + 1;
17        }
18    }
19    return lo;
20};
21
22// Inclusion-exclusion: count the ugly numbers in [1, x].
23function countUgly(x, a, b, c, lab, lac, lbc, labc) {
24    return (
25        Math.floor(x / a) +
26        Math.floor(x / b) +
27        Math.floor(x / c) -
28        Math.floor(x / lab) -
29        Math.floor(x / lac) -
30        Math.floor(x / lbc) +
31        Math.floor(x / labc)
32    );
33}
34
35// The answer is at most 2 * 10^9; larger LCMs contribute nothing to the count.
36// Cap them at 2 * 10^9 + 1 to stay within the exact range of Number.
37function lcm(x, y) {
38    return Math.min((x / gcd(x, y)) * y, 2000000001);
39}
40
41function gcd(x, y) {
42    while (y !== 0) {
43        [x, y] = [y, x % y];
44    }
45    return x;
46}