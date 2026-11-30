class UnionFind:
    def __init__(self, n: int):
        self.parent = [*range(n)]
        self.rank = [1] * n
        self.banned = [set() for _ in range(n)]
               
    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, x: int, y: int) -> None:
        x, y = self.find(x), self.find(y)
        if x == y:
            return True
        if any(y == self.find(u) for u in self.banned[x]):
            return False
        if self.rank[x] < self.rank[y]:
            self.parent[x] = y
            self.banned[y].update(self.banned[x])
            self.banned[x].clear()
        else:
            self.parent[y] = x      
            self.banned[x].update(self.banned[y])
            self.banned[y].clear()
            if self.rank[x] == self.rank[y]:
                self.rank[x] += 1
        return True
            
class Solution:
    def friendRequests(self, n: int, restrictions: list[list[int]], requests: list[list[int]]) -> list[bool]:
        uf = UnionFind(n)
        for u, v in restrictions:
            uf.banned[u].add(v)
            uf.banned[v].add(u)      
        return [uf.union(u, v) for u, v in requests]