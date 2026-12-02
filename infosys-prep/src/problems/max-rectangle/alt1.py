rows, cols = map(int, input().split())
heights = [0] * cols     # heights[col] = how many 1s stand one above another in this column, ending at the current row
start = [0] * cols       # start[col] = the first column a bar of height heights[col] can stretch to
end = [cols] * cols      # end[col] = one past the last column it can stretch to
best = 0
for row in range(rows):
    cells = list(map(int, input().split()))
    run_start = 0                            # first column of the current run of 1s in this row
    for col in range(cols):
        if cells[col] == 1:
            heights[col] += 1
            start[col] = max(start[col], run_start)   # limited by the rows above AND by this row
        else:
            heights[col] = 0
            start[col] = 0                   # no bar here, so no limit for the row below
            run_start = col + 1
    run_end = cols                           # one past the last column of the current run, walking right to left
    for col in range(cols - 1, -1, -1):
        if cells[col] == 1:
            end[col] = min(end[col], run_end)
        else:
            end[col] = cols
            run_end = col
    for col in range(cols):
        best = max(best, heights[col] * (end[col] - start[col]))   # height heights[col], from start[col] up to end[col]
print(best)
