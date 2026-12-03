1var sortItems = function(n, m, group, beforeItems) {
2    const toposort = (before) => {  // before[v]: everything that must come before v
3        const after = before.map(() => []);  // after[u]: everything that waits for u
4        before.forEach((earlier, v) => earlier.forEach(u => after[u].push(v)));
5        const need = before.map(earlier => earlier.length);  // need[v]: how many v still waits for
6        const ready = [...need.keys()].filter(v => !need[v]);
7        for (const u of ready)  // the list grows while we walk it
8            for (const v of after[u])
9                if (!--need[v])
10                    ready.push(v);
11        return ready.length === before.length ? ready : [];  // a cycle leaves somebody waiting
12    };
13
14    group = group.map((g, i) => g >= 0 ? g : m + i);  // an item without a group is its own group
15    const beforeGroups = Array.from({length: m + n}, () => []);  // the groups that must come before each group
16    group.forEach((g, i) => {
17        for (const j of beforeItems[i])
18            if (group[j] !== g)
19                beforeGroups[g].push(group[j]);
20    });
21
22    const items = toposort(beforeItems), groups = toposort(beforeGroups);
23    if (!items.length || !groups.length)
24        return [];
25    const rank = new Array(m + n);
26    groups.forEach((g, r) => rank[g] = r);
27    return items.sort((i, j) => rank[group[i]] - rank[group[j]]);  // stable: the items of a group keep their order
28};