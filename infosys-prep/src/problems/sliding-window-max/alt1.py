# Another way: a max-heap of (value, position); before reading the top, throw away tops that slid out of the window.
import heapq

n, width = map(int, input().split())          # n = how many numbers, width = how many numbers fit in one window
numbers = list(map(int, input().split()))

# Python's heapq always keeps the SMALLEST entry on top, so we store -value to get the biggest value on top
heap = []                                     # entries are (-value, position)
answers = []
for i in range(n):
    heapq.heappush(heap, (-numbers[i], i))
    if i >= width - 1:
        while heap[0][1] <= i - width:
            heapq.heappop(heap)               # the top has slid out of the window: throw it away only now ("lazy removal")
        answers.append(-heap[0][0])           # the top is the biggest value still inside the window

print(' '.join(map(str, answers)))
