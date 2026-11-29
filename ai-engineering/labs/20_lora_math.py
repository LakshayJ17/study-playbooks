"""Lab 20 · LoRA parameter maths

What it shows: counts how many numbers full fine-tuning and LoRA train for a few matrix sizes
    and ranks, then builds W + A·B for a tiny 4 × 4 matrix with rank 1, printing every step.
Run it:  python3 20_lora_math.py
Needs:   only Python 3.10 or newer (nothing to install)
"""


def full_count(d):
    """Full fine-tuning changes every number in a d x d weight matrix."""
    return d * d


def lora_count(d, r):
    """LoRA trains A (d x r) and B (r x d) instead, and leaves W frozen."""
    return d * r + r * d


def matmul_col_row(a, b):
    """A column (d x 1) times a row (1 x d) gives a d x d matrix: row i is a[i] times b."""
    return [[x * y for y in b] for x in a]


def add(m1, m2):
    return [[x + y for x, y in zip(r1, r2)] for r1, r2 in zip(m1, m2)]


def times_vector(m, x):
    """Matrix times vector: each row's dot product with x."""
    return [sum(w * v for w, v in zip(row, x)) for row in m]


def show(name, m):
    print(f"  {name}:")
    for row in m:
        print("    [" + ", ".join(f"{v:>2}" for v in row) + "]")


# 1. One big matrix, slowly
d, r = 4096, 8
print(f"Step 1: one weight matrix with d = {d:,} and LoRA rank r = {r}")
print(f"  full fine-tuning trains {d:,} x {d:,} = {full_count(d):,} numbers")
lora = lora_count(d, r)
print(f"  LoRA trains A ({d:,} x {r}) + B ({r} x {d:,}) = {d * r:,} + {r * d:,} = {lora:,} numbers")
share = lora / full_count(d)
print(f"  share = {lora:,} / {full_count(d):,} = {share * 100:.2f}% (1 in {round(1 / share)})")
print(f"  shortcut: 2 x r / d = {2 * r} / {d:,} gives the same share")
print()

# 2. The same count for other sizes and ranks. Bigger d means a smaller share.
print("Step 2: other sizes and ranks")
print(f"  {'d':>6} {'r':>3} {'full':>12} {'LoRA':>9} {'share':>7}")
for d2, r2 in [(1024, 8), (4096, 8), (4096, 16), (4096, 32), (8192, 8)]:
    s = lora_count(d2, r2) / full_count(d2) * 100
    print(f"  {d2:>6,} {r2:>3} {full_count(d2):>12,} {lora_count(d2, r2):>9,} {s:>6.2f}%")
print()

# 3. A model has many such matrices. Example: 32 layers, LoRA on 4 matrices in each.
layers, per_layer = 32, 4
trainable = layers * per_layer * lora  # lora is still the d = 4,096, r = 8 count
print(f"Step 3: {layers} layers x {per_layer} matrices x {lora:,} = {trainable:,} trainable numbers")
# Stored as 16-bit numbers (2 bytes each), the whole LoRA "adapter" is small.
print(f"  at 2 bytes each that is {trainable * 2:,} bytes, about {trainable * 2 / 1e6:.1f} MB")
print()

# 4. A tiny demo you can check by hand: 4 x 4 matrix, rank 1
W = [[2, 0, 1, 0],
     [0, 3, 0, 1],
     [1, 0, 2, 0],
     [0, 1, 0, 3]]
A = [1, 0, 2, 1]     # a column: 4 x 1
B = [0, 1, 0, -1]    # a row:    1 x 4
print("Step 4: W + A·B with a 4 x 4 matrix and rank 1")
show("W (frozen, 16 numbers)", W)
print(f"  A = {A} (4 x 1), B = {B} (1 x 4): 8 trained numbers")
AB = matmul_col_row(A, B)
for i, a in enumerate(A):
    print(f"  row {i} of A·B = {a} x {B} = {AB[i]}")
show("A·B (every row is a multiple of B: rank 1)", AB)
W_new = add(W, AB)
show("W + A·B", W_new)
print("  Before training, A starts as all zeros, so A·B is all zeros and W + A·B = W.")
print()

# 5. Using the adapted matrix. Two routes give the same answer; the second never
#    builds the big A·B matrix, which is why LoRA is cheap during training.
x = [1, 2, 0, 1]
print(f"Step 5: apply it to an input x = {x}")
print(f"  (W + A·B) x = {times_vector(W_new, x)}")
Wx = times_vector(W, x)
Bx = sum(b * v for b, v in zip(B, x))
print(f"  W x = {Wx}, B x = {Bx}, A (B x) = {[a * Bx for a in A]}")
print(f"  W x + A (B x) = {[p + a * Bx for p, a in zip(Wx, A)]}  (same answer)")
