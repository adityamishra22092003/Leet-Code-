1class UnionFind:
2    def __init__(self, size: int):
3        self.root = [i for i in range(size)]
4        self.rank = [1 for _ in range(size)]
5        
6    def find(self, x: int) -> int:
7        if x == self.root[x]:
8            return x
9        
10        self.root[x] = self.find(self.root[x])
11        return self.root[x]
12    
13    def union(self, x: int, y: int) -> None:
14        root_x, root_y = self.find(x), self.find(y)
15        if root_x != root_y:
16            if self.rank[root_x] > self.rank[root_y]:
17                self.root[root_y] = root_x
18            elif self.rank[root_x] < self.rank[root_y]:
19                self.root[root_x] = root_y
20            else:
21                self.root[root_y] = root_x
22                self.rank[root_x] += 1
23    
24    def connected(self, x: int, y: int) -> bool:
25        return self.find(x) == self.find(y)
26
27class Solution:
28    def smallestStringWithSwaps(self, s: str, pairs: List[List[int]]) -> str:
29        n = len(s)
30        uf = UnionFind(n)
31        for x, y in pairs:
32            uf.union(x, y)
33        
34        alias = defaultdict(list)
35        for i in range(n):
36            root = uf.find(i)
37            alias[root].append(s[i])
38        for i in alias:
39            alias[i].sort(reverse=True)
40                
41        res = []
42        for i in range(n):
43            res.append(alias[uf.find(i)].pop())
44        
45        return ''.join(res)