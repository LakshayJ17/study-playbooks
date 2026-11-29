"""Lab 17 · A tiny vector index (IVF)

What it shows: groups vectors into clusters with k-means, then searches only the nearest clusters.
    It counts distance calculations and checks the results against brute force with recall@5.
Run it:  python3 17_vector_index.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import random


def sq_dist(a, b):
    """Squared straight-line distance. We skip the square root: it never changes which is closer."""
    return sum((x - y) ** 2 for x, y in zip(a, b))


def mean(vectors):
    """The centre of a group of vectors: the average of each position."""
    return [sum(column) / len(vectors) for column in zip(*vectors)]


def nearest(query, points, ids, k):
    """Brute force over the given ids: the k ids whose points are closest to the query."""
    return sorted(ids, key=lambda i: sq_dist(query, points[i]))[:k]


def ivf_search(query, points, centroids, groups, nprobe, k):
    """Compare the query with every centroid, then search only the nprobe closest clusters."""
    order = sorted(range(len(centroids)), key=lambda c: sq_dist(query, centroids[c]))
    candidates = [i for c in order[:nprobe] for i in groups[c]]
    calcs = len(centroids) + len(candidates)    # distance calculations we had to do
    return nearest(query, points, candidates, k), calcs


def assign(points, centroids):
    """Put every point into the group of its closest centroid."""
    groups = [[] for _ in centroids]
    for i, p in enumerate(points):
        groups[min(range(len(centroids)), key=lambda c: sq_dist(p, centroids[c]))].append(i)
    return groups


def kmeans(points, k, rounds=8):
    """Simple k-means: start from k random points, then repeat 'assign, move each centre to its group's mean'."""
    centroids = [points[i][:] for i in random.sample(range(len(points)), k)]
    for _ in range(rounds):
        groups = assign(points, centroids)
        for c, group in enumerate(groups):
            if group:                       # an empty group keeps its old centre
                centroids[c] = mean([points[i] for i in group])
    return centroids, assign(points, centroids)


# Step 1: the lesson's tiny example, 9 points in 3 clusters (worked by hand in the lesson).
points = [(1, 1), (2, 1), (3, 4), (8, 1), (9, 3), (10, 2), (2, 8), (4, 9), (3, 10)]
groups = [[0, 1, 2], [3, 4, 5], [6, 7, 8]]          # clusters A, B and C
names = "ABC"
centroids = [mean([points[i] for i in g]) for g in groups]
query = (4, 6)
print("Step 1: tiny example, query", query)
for name, c in zip(names, centroids):
    print(f"  centroid {name} = ({c[0]:g}, {c[1]:g}), squared distance to query = {sq_dist(query, c):g}")
truth = nearest(query, points, range(len(points)), 1)[0]
print(f"  brute force: nearest is {points[truth]} (squared distance {sq_dist(query, points[truth])}), 9 calculations")
for nprobe in (1, 2):
    found, calcs = ivf_search(query, points, centroids, groups, nprobe, 1)
    verdict = "correct" if found[0] == truth else "missed the true nearest"
    print(f"  IVF nprobe={nprobe}: found {points[found[0]]} (squared distance "
          f"{sq_dist(query, points[found[0]])}), {calcs} calculations, {verdict}")
print()

# Step 2: a bigger, random data set. Real embeddings are not spread evenly: texts about the same
# topic sit close together. We imitate that: 40 hidden topic centres, each point = a topic + noise.
random.seed(42)
DIM, N, TOPICS, CLUSTERS, QUERIES, K = 16, 4000, 40, 40, 20, 5
topics = [[random.gauss(0, 1) for _ in range(DIM)] for _ in range(TOPICS)]


def make_point():
    centre = random.choice(topics)
    return [x + random.gauss(0, 0.8) for x in centre]


data = [make_point() for _ in range(N)]
queries = [make_point() for _ in range(QUERIES)]
print(f"Step 2: {N} vectors with {DIM} numbers each, {QUERIES} test queries")

# Step 3: build the index once (the slow part, done ahead of time).
centroids, groups = kmeans(data, CLUSTERS)
sizes = sorted(len(g) for g in groups)
print(f"Step 3: k-means made {CLUSTERS} clusters; sizes from {sizes[0]} to {sizes[-1]} vectors")
print()

# Step 4: search. Brute force gives the true top 5; IVF is checked against it.
truths = [set(nearest(q, data, range(N), K)) for q in queries]
print(f"Step 4: top-{K} search, averaged over {QUERIES} queries")
print(f"  {'method':<18}{'calculations':>13}{'times fewer':>13}{'recall@' + str(K):>11}")
print(f"  {'brute force':<18}{N:>13}{1:>13.1f}{1:>11.2f}")
for nprobe in (1, 2, 4, 8):
    total_calcs, total_recall = 0, 0.0
    for q, truth in zip(queries, truths):
        found, calcs = ivf_search(q, data, centroids, groups, nprobe, K)
        total_calcs += calcs
        total_recall += len(truth & set(found)) / K   # share of the true top 5 that IVF also found
    calcs = total_calcs / QUERIES
    print(f"  {'IVF nprobe=' + str(nprobe):<18}{calcs:>13.0f}{N / calcs:>13.1f}{total_recall / QUERIES:>11.2f}")
print()
print("Reading the table: searching more clusters costs more calculations but finds more of the true top 5.")
