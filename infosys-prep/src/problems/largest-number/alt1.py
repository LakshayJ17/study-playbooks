n = int(input())                   # n = how many numbers
numbers = input().split()          # keep them as strings, like "30"

# long enough to see any difference between two numbers: twice the longest one
key_length = 2 * max(len(number) for number in numbers)


def key(number):
    # repeat the digits and cut to key_length characters: "3" -> "3333", "30" -> "3030" (key_length = 4)
    return (number * (key_length // len(number) + 1))[:key_length]


numbers.sort(key=key, reverse=True)        # biggest key first, a plain text sort
result = "".join(numbers)

if result[0] == "0":               # every number was 0
    result = "0"
print(result)
