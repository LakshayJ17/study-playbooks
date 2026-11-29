"""Lab 05 · A tiny neural network that learns XOR

What it shows: one neuron by hand, a hand-built two-layer network that solves XOR, then a
    2-3-1 network that learns XOR from random weights with backpropagation.
Run it:  python3 05_tiny_network.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import math
import random


def relu(z):
    return max(0.0, z)        # keep positives, turn negatives into 0


def sigmoid(z):
    return 1 / (1 + math.exp(-z))   # squash any number into the range 0 to 1


def neuron(inputs, weights, bias):
    """Weighted sum: multiply each input by its weight, add them up, add the bias."""
    return sum(x * w for x, w in zip(inputs, weights)) + bias


# 1. One neuron, slowly
x, w, b = [1, 0.5], [0.8, -0.4], 0.1
z = neuron(x, w, b)
print("Step 1: one neuron with inputs", x, "weights", w, "bias", b)
print(f"  z = 1 x 0.8 + 0.5 x (-0.4) + 0.1 = 0.8 - 0.2 + 0.1 = {z:.3f}")
print(f"  ReLU(z) = {relu(z):.3f}    ReLU(-z) = {relu(-z):.3f}")
print(f"  sigmoid(z) = 1 / (1 + e^-{z:.1f}) = 1 / (1 + {math.exp(-z):.3f}) = {sigmoid(z):.3f}")
print()

# 2. XOR with weights chosen by hand: hidden layer of 2 ReLU neurons, then 1 output neuron
XOR = [([0, 0], 0), ([0, 1], 1), ([1, 0], 1), ([1, 1], 0)]
W1, b1 = [[1, 1], [1, 1]], [0, -1]     # each row is one hidden neuron's weights
W2, b2 = [1, -2], 0
print("Step 2: a hand-built 2-layer network solves XOR")
for inputs, target in XOR:
    h = [relu(neuron(inputs, W1[j], b1[j])) for j in range(2)]   # a layer = many neurons at once
    out = neuron(h, W2, b2)
    print(f"  input {inputs}  hidden {[round(v) for v in h]}  output {out:.0f}  (want {target})")
print()

# 3. Counting parameters (every weight and every bias is one knob)
print("Step 3: counting knobs")
print(f"  our 2-3-1 network: 2 x 3 + 3 + 3 x 1 + 1 = {2 * 3 + 3 + 3 * 1 + 1}")
print(f"  a layer from 784 inputs to 128 neurons: 784 x 128 + 128 = {784 * 128 + 128:,}")
print()

# 4. Learn XOR from random weights: 2 inputs -> 3 hidden (sigmoid) -> 1 output (sigmoid)
random.seed(42)                      # same "random" start every run, so the output is repeatable
H = 3
V = [[random.uniform(-1, 1) for _ in range(2)] for _ in range(H)]   # hidden weights
c = [0.0] * H                                                        # hidden biases
U = [random.uniform(-1, 1) for _ in range(H)]                       # output weights
d = 0.0                                                              # output bias
lr = 0.5


def forward(inputs):
    h = [sigmoid(neuron(inputs, V[j], c[j])) for j in range(H)]
    p = sigmoid(neuron(h, U, d))     # p = the network's probability that XOR is 1
    return h, p


def average_loss():
    """Cross-entropy, as in the softmax lesson: -ln(probability given to the right answer)."""
    total = 0.0
    for inputs, y in XOR:
        p = forward(inputs)[1]
        total += -math.log(p if y == 1 else 1 - p)
    return total / len(XOR)


print("Step 4: train a 2-3-1 network on XOR with backpropagation (learning rate 0.5)")
for epoch in range(2001):
    if epoch % 250 == 0:
        print(f"  epoch {epoch:>4}: loss {average_loss():.4f}")
    for inputs, y in XOR:
        h, p = forward(inputs)
        # Backward pass: pass the blame from the output back to each weight (the chain rule).
        blame_out = p - y                     # for sigmoid + cross-entropy this is the whole slope
        blame_h = [blame_out * U[j] * h[j] * (1 - h[j]) for j in range(H)]   # sigmoid slope = h(1-h)
        # Gradient descent on every knob: weight <- weight - lr x (blame x input that fed it)
        for j in range(H):
            U[j] -= lr * blame_out * h[j]
            V[j][0] -= lr * blame_h[j] * inputs[0]
            V[j][1] -= lr * blame_h[j] * inputs[1]
            c[j] -= lr * blame_h[j]
        d -= lr * blame_out

print("  final predictions:")
for inputs, y in XOR:
    p = forward(inputs)[1]
    print(f"    {inputs} -> {p:.3f}  rounds to {round(p)}  (want {y})")

# 5. One neuron alone cannot do it. Train a single sigmoid neuron the same way.
w1, w2, b0 = 0.5, -0.5, 0.2          # any start ends in the same place
for epoch in range(2000):
    g1 = g2 = g0 = 0.0
    for (a, bb), y in XOR:            # add up the blame over all 4 rows, then take one step
        p = sigmoid(w1 * a + w2 * bb + b0)
        g1, g2, g0 = g1 + (p - y) * a, g2 + (p - y) * bb, g0 + (p - y)
    w1, w2, b0 = w1 - lr * g1, w2 - lr * g2, b0 - lr * g0
preds = [sigmoid(w1 * a + w2 * bb + b0) for (a, bb), _ in XOR]
loss1 = sum(-math.log(p if y == 1 else 1 - p) for p, (_, y) in zip(preds, XOR)) / 4
print()
print("Step 5: a single neuron trained on XOR for 2000 epochs")
print(f"  predictions: {[round(p, 3) for p in preds]}  loss {loss1:.3f}")
print("  It gives up and says 0.5 for everything: no single straight line separates XOR.")
