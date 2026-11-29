"""Lab 03 · Gradient descent by hand

What it shows: fits "marks = w x hours" to three students by repeatedly stepping w downhill
    on the loss, prints every step, compares learning rates, then adds a bias b.
Run it:  python3 03_gradient_descent.py
Needs:   only Python 3.10 or newer (nothing to install)
"""

hours = [1, 2, 3]   # hours each student studied (the input x)
marks = [2, 4, 6]   # marks out of 10 they scored (the answer y we want to predict)


def loss(w, b=0.0, ys=marks):
    """Mean squared error: average of (prediction - answer) squared."""
    errors = [(w * x + b) - y for x, y in zip(hours, ys)]
    return sum(e * e for e in errors) / len(errors)


def gradients(w, b=0.0, ys=marks):
    """Slope of the loss for w and for b. Calculus gives: average of 2 x error x input."""
    errors = [(w * x + b) - y for x, y in zip(hours, ys)]
    n = len(errors)
    grad_w = sum(2 * e * x for e, x in zip(errors, hours)) / n
    grad_b = sum(2 * e for e in errors) / n   # for b the "input" is always 1
    return grad_w, grad_b


# 1. The loss for one guess, w = 0.5
w = 0.5
preds = [w * x for x in hours]
errors = [p - y for p, y in zip(preds, marks)]
print("Step 1: guess w = 0.5")
print("  predictions:", preds, " real marks:", marks)
print("  errors (prediction - real):", errors)
print("  squared errors:", [e * e for e in errors])
print(f"  loss = mean of the squares = {loss(w):.3f}")
print()

# 2. The gradient: which way is downhill?
g, _ = gradients(w)
nudge = (loss(w + 0.001) - loss(w)) / 0.001   # the same slope, measured by a tiny nudge
print("Step 2: the slope (gradient) of the loss at w = 0.5")
print(f"  formula: average of 2 x error x hours = {g:.3f}")
print(f"  check by nudging w to 0.501: loss changes by {nudge:.3f} per unit of w")
print("  negative slope -> the loss goes down if w goes UP")
print()

# 3. Three full update steps, then keep going
lr = 0.05
print(f"Step 3: update w <- w - learning_rate x gradient, learning rate {lr}")
w = 0.5
for step in range(1, 21):
    g, _ = gradients(w)
    new_w = w - lr * g
    if step <= 3:
        print(f"  step {step}: w = {w:.3f}  loss = {loss(w):.3f}  gradient = {g:.3f}"
              f"  new w = {w:.3f} - {lr} x ({g:.3f}) = {new_w:.3f}")
    w = new_w
    if step == 3:
        print(f"  after 3 steps: w = {w:.3f}  loss = {loss(w):.3f}")
print(f"  after 20 steps: w = {w:.3f}  loss = {loss(w):.3f}   (the true answer is 2 marks per hour)")
print()

# 4. Learning rate: too small, about right, too big
print("Step 4: the same 3 steps with three learning rates (start w = 0.5)")
for lr in [0.005, 0.05, 0.25]:
    w = 0.5
    ws, losses = [w], [loss(w)]
    for _ in range(3):
        w = w - lr * gradients(w)[0]
        ws.append(w)
        losses.append(loss(w))
    print(f"  learning rate {lr:<5}  w:    {' -> '.join(f'{v:.3f}' for v in ws)}")
    print(f"  {'':21}loss: {' -> '.join(f'{v:.3f}' for v in losses)}")
print("  0.005 crawls, 0.05 settles, 0.25 jumps over the valley and gets worse each step")
print()

# 5. Add a bias: every student also gets 1 mark for turning up
marks2 = [3, 5, 7]
print("Step 5: new marks", marks2, "- now try  marks = w x hours + b")
w = 0.5
for _ in range(200):
    w -= 0.05 * gradients(w, 0.0, marks2)[0]
print(f"  w alone (b fixed at 0): best w = {w:.3f}, loss stays at {loss(w, 0.0, marks2):.3f}")
w, b = 0.5, 0.0
gw, gb = gradients(w, b, marks2)
print(f"  with b, first step: gradient for w = {gw:.3f}, for b = {gb:.3f}"
      f"  ->  w = {w - 0.05 * gw:.3f}, b = {b - 0.05 * gb:.3f}")
for _ in range(1000):
    gw, gb = gradients(w, b, marks2)
    w, b = w - 0.05 * gw, b - 0.05 * gb   # update both knobs at the same time
print(f"  with b, after 1000 steps: w = {w:.3f}, b = {b:.3f}, loss = {loss(w, b, marks2):.3f}")
