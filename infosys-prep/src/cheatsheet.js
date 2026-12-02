/* Python & Java syntax cheat sheet: the everyday operations an exam solution needs.
   Every snippet is checked by tools/test_cheatsheet.py (Python runs, Java compiles and runs).
   Java snippets assume: import java.util.*; import java.io.*;  */
window.CHEATSHEET = [
  {
    group: 'Read input and print',
    note: 'Most Infosys questions give the input on standard input. In Java, start with Scanner (simplest); switch to BufferedReader when the input is very large.',
    items: [
      {
        t: 'Read n, then n numbers (Scanner: simplest)',
        py: `n = int(input())
nums = list(map(int, input().split()))`,
        java: `Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int[] nums = new int[n];
for (int i = 0; i < n; i++) nums[i] = sc.nextInt();`,
        tipLang: 'java', tip: 'Scanner is the easiest to read and write, and fine for most inputs. With 10<sup>5</sup> numbers or more, use the BufferedReader version below: on 10 lakh numbers it was about 5 times faster (about 50 ms against 250 ms on a laptop).'
      },
      {
        t: 'Read a whole line after a number (the Scanner trap)',
        py: `n = int(input())
line = input().strip()`,
        java: `Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
sc.nextLine();                 // skip the rest of the number's line
String line = sc.nextLine();   // now this reads the next real line`,
        tipLang: 'java', tip: '<code>nextInt()</code> leaves the Enter key behind. Without the extra <code>sc.nextLine()</code>, the next <code>nextLine()</code> returns an empty string.'
      },
      {
        t: 'Read n, then n numbers (BufferedReader: faster)',
        py: `import sys
data = sys.stdin.read().split()
n = int(data[0])
nums = [int(word) for word in data[1:1 + n]]`,
        java: `BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
StreamTokenizer in = new StreamTokenizer(br);
in.nextToken(); int n = (int) in.nval;
int[] nums = new int[n];
for (int i = 0; i < n; i++) { in.nextToken(); nums[i] = (int) in.nval; }`,
        tipLang: 'java', tip: 'StreamTokenizer reads numbers as double, so it is only exact up to about 9 &times; 10<sup>15</sup>. For values near 10<sup>18</sup>, read with <code>StringTokenizer</code> and <code>Long.parseLong</code>.'
      },
      {
        t: 'Read one whole line as text',
        py: `line = sys.stdin.readline().strip()`,
        java: `String line = br.readLine().trim();`
      },
      {
        t: 'Read a line of numbers when you do not know how many',
        py: `nums = list(map(int, sys.stdin.readline().split()))`,
        java: `StringTokenizer st = new StringTokenizer(br.readLine());
ArrayList<Integer> nums = new ArrayList<>();
while (st.hasMoreTokens()) nums.add(Integer.parseInt(st.nextToken()));`
      },
      {
        t: 'Print a list on one line, separated by spaces',
        py: `print(*nums)                      # 1 2 3
print(' '.join(map(str, nums)))   # same thing`,
        java: `StringBuilder sb = new StringBuilder();
for (int i = 0; i < nums.length; i++) {
    if (i > 0) sb.append(' ');
    sb.append(nums[i]);
}
System.out.println(sb);`
      },
      {
        t: 'Print many lines fast',
        py: `out = []
for value in nums:
    out.append(str(value))
sys.stdout.write('\\n'.join(out) + '\\n')`,
        java: `PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
for (int value : nums) out.println(value);
out.flush();   // without flush nothing is printed`
      }
    ]
  },
  {
    group: 'Numbers',
    note: 'These are the lines where Python and Java give different answers. Most wrong answers on negative numbers come from here.',
    items: [
      {
        t: 'Whole-number division and remainder',
        py: `print(7 // 2)    # 3
print(-7 // 2)   # -4  (rounds down)
print(-7 % 3)    # 2   (never negative)
print(7 / 2)     # 3.5 (a float!)`,
        java: `System.out.println(7 / 2);    // 3
System.out.println(-7 / 2);   // -3  (rounds toward zero)
System.out.println(-7 % 3);   // -1  (can be negative)
int r = ((-7 % 3) + 3) % 3;   // 2   safe remainder`
      },
      {
        t: 'Big sums and products (overflow)',
        py: `total = 10**9 * 10**9   # Python ints never overflow`,
        java: `int price = 1000000000, quantity = 1000000000;
long bad = price * quantity;          // WRONG: multiplied as int first
long good = (long) price * quantity;  // RIGHT: 1000000000000000000`
      },
      {
        t: 'Biggest and smallest possible values',
        py: `INF = float('inf')
best = max(3, 9)        # 9
small = min(nums)       # smallest in a list`,
        java: `long INF = Long.MAX_VALUE;      // about 9.2 * 10^18
int IMAX = Integer.MAX_VALUE;  // 2147483647
int best = Math.max(3, 9);     // 9`
      },
      {
        t: 'Rounding up a division (positive numbers)',
        py: `boxes = (25 + 10 - 1) // 10   # 3 boxes of 10 hold 25 items`,
        java: `int boxes = (25 + 10 - 1) / 10;  // 3`
      },
      {
        t: 'GCD and LCM',
        py: `import math
g = math.gcd(12, 18)          # 6
l = 12 * 18 // math.gcd(12, 18)  # 36`,
        java: `static long gcd(long a, long b) { return b == 0 ? a : gcd(b, a % b); }
// lcm: a / gcd(a, b) * b   (divide first to avoid overflow)`,
        javaMember: true
      },
      {
        t: 'Power with modulo (for "print the answer mod 10^9+7")',
        py: `MOD = 10**9 + 7
p = pow(2, 50, MOD)   # 2^50 mod MOD, fast`,
        java: `static long power(long b, long e, long mod) {
    long result = 1; b %= mod;
    while (e > 0) {
        if ((e & 1) == 1) result = result * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return result;
}`,
        javaMember: true
      }
    ]
  },
  {
    group: 'Arrays and lists',
    items: [
      {
        t: 'Make an array of n zeros, and a 2D grid',
        py: `n, m = 3, 4
arr = [0] * n
grid = [[0] * m for _ in range(n)]   # NOT [[0] * m] * n`,
        java: `int n = 3, m = 4;
int[] arr = new int[n];          // filled with 0
int[][] grid = new int[n][m];
Arrays.fill(arr, -1);            // fill with -1`,
        tipLang: 'python', tip: 'In Python, <code>[[0] * m] * n</code> makes n copies of the <i>same</i> row: changing one cell changes the whole column.'
      },
      {
        t: 'A list that grows',
        py: `nums = []
nums.append(5)
print(len(nums), nums[0])`,
        java: `ArrayList<Integer> nums = new ArrayList<>();
nums.add(5);
System.out.println(nums.size() + " " + nums.get(0));`
      },
      {
        t: 'Sort small to big, and big to small',
        py: `nums.sort()                 # small to big
nums.sort(reverse=True)     # big to small
in_order = sorted(nums)     # new sorted copy`,
        java: `Arrays.sort(nums);                               // int[] small to big
Integer[] boxed = {3, 1, 2};
Arrays.sort(boxed, Collections.reverseOrder());  // big to small needs Integer[]`
      },
      {
        t: 'Sort pairs by a rule (second value, then first)',
        py: `pairs = [(1, 5), (2, 3), (0, 3)]
pairs.sort(key=lambda p: (p[1], p[0]))
# [(0, 3), (2, 3), (1, 5)]`,
        java: `int[][] pairs = {{1, 5}, {2, 3}, {0, 3}};
Arrays.sort(pairs, (p, q) -> p[1] != q[1]
        ? Integer.compare(p[1], q[1])
        : Integer.compare(p[0], q[0]));`,
        tipLang: 'java', tip: 'In Java use <code>Integer.compare(x, y)</code>, not <code>x - y</code>: the subtraction can overflow for big or negative values.'
      },
      {
        t: 'Sum, copy and reverse',
        py: `total = sum(nums)
copy = nums[:]
reversed_nums = nums[::-1]`,
        java: `long total = 0;
for (int value : nums) total += value;
int[] copy = nums.clone();
int[] reversedNums = new int[nums.length];
for (int i = 0; i < nums.length; i++) reversedNums[i] = nums[nums.length - 1 - i];`
      },
      {
        t: 'Prefix sums (sum of any range in O(1))',
        py: `prefix = [0] * (len(nums) + 1)      # prefix[i] = sum of the first i numbers
for i in range(len(nums)):
    prefix[i + 1] = prefix[i] + nums[i]
# sum of nums[left..right] = prefix[right + 1] - prefix[left]`,
        java: `long[] prefix = new long[nums.length + 1];   // prefix[i] = sum of the first i numbers
for (int i = 0; i < nums.length; i++) prefix[i + 1] = prefix[i] + nums[i];
// sum of nums[left..right] = prefix[right + 1] - prefix[left]`
      }
    ]
  },
  {
    group: 'Strings',
    items: [
      {
        t: 'Loop over characters; letter to number',
        py: `s = "abc"
for ch in s:
    idx = ord(ch) - ord('a')   # a=0, b=1, ...`,
        java: `String s = "abc";
for (char ch : s.toCharArray()) {
    int idx = ch - 'a';          // a=0, b=1, ...
}`
      },
      {
        t: 'Build a string inside a loop',
        py: `parts = []
for i in range(3):
    parts.append(str(i))
res = ''.join(parts)   # "012"`,
        java: `StringBuilder sb = new StringBuilder();
for (int i = 0; i < 3; i++) sb.append(i);
String res = sb.toString();   // "012"`,
        tip: 'Adding to a string with <code>+=</code> in a loop copies the whole string each time: O(n<sup>2</sup>) for long strings.'
      },
      {
        t: 'Compare, reverse, palindrome check',
        py: `word, other = "level", "level"
same = (word == other)
backwards = word[::-1]
is_palindrome = (word == backwards)`,
        java: `String word = "level", other = "level";
boolean same = word.equals(other);    // never word == other
String backwards = new StringBuilder(word).reverse().toString();
boolean isPalindrome = word.equals(backwards);`
      },
      {
        t: 'Split words; text to number and back',
        py: `words = "  hi   there ".split()   # ['hi', 'there']
num = int("42")
txt = str(42)`,
        java: `String[] words = "  hi   there ".trim().split("\\\\s+");
int num = Integer.parseInt("42");
long big = Long.parseLong("9000000000");
String txt = String.valueOf(42);`
      },
      {
        t: 'Digits of a number',
        py: `n = 1234
digit_sum = sum(int(c) for c in str(n))   # 10`,
        java: `int n = 1234, digitSum = 0;
while (n > 0) { digitSum += n % 10; n /= 10; }   // 10`
      }
    ]
  },
  {
    group: 'Hash maps and sets',
    note: 'A map answers "how many times did I see x?" in O(1). A set answers "have I seen x?" in O(1).',
    items: [
      {
        t: 'Count how often each value appears',
        py: `from collections import Counter
count = Counter([3, 1, 3])     # {3: 2, 1: 1}: 3 appears twice, 1 once
print(count[3], count[7])      # 2 0  (a missing key gives 0)`,
        java: `HashMap<Integer, Integer> count = new HashMap<>();   // value -> how many times it appears
for (int value : new int[]{3, 1, 3}) {
    count.put(value, count.getOrDefault(value, 0) + 1);
}
System.out.println(count.get(3) + " " + count.getOrDefault(7, 0));   // 2 0`
      },
      {
        t: 'Walk through a map',
        py: `for value, times in count.items():
    print(value, times)`,
        java: `for (Map.Entry<Integer, Integer> entry : count.entrySet()) {
    System.out.println(entry.getKey() + " " + entry.getValue());   // value, times
}`
      },
      {
        t: 'Remember what you have seen',
        py: `seen = set()
seen.add(5)
print(5 in seen)   # True`,
        java: `HashSet<Integer> seen = new HashSet<>();
seen.add(5);
System.out.println(seen.contains(5));   // true`
      },
      {
        t: 'Keys in sorted order',
        py: `for value in sorted(count):
    print(value, count[value])`,
        java: `TreeMap<Integer, Integer> sortedCount = new TreeMap<>(count);   // keys kept in sorted order
int smallestKey = sortedCount.firstKey();
Integer atMost4 = sortedCount.floorKey(4);   // biggest key <= 4, or null`
      },
      {
        t: 'Compare two map values (Java trap)',
        py: `same = (count[1] == count[3])   # fine in Python`,
        java: `boolean same = count.get(1).equals(count.get(3));   // == on Integer objects breaks above 127`
      }
    ]
  },
  {
    group: 'Stack, queue and heap',
    items: [
      {
        t: 'Stack (last in, first out)',
        py: `st = []
st.append(4)       # push
top = st[-1]       # peek
st.pop()           # pop
empty = not st`,
        java: `ArrayDeque<Integer> st = new ArrayDeque<>();
st.push(4);                   // push
int top = st.peek();          // peek
st.pop();                     // pop
boolean empty = st.isEmpty();`
      },
      {
        t: 'Queue (first in, first out), used in BFS',
        py: `from collections import deque
q = deque([1])
q.append(2)        # add at the back
first = q.popleft()   # take from the front: 1`,
        java: `ArrayDeque<Integer> q = new ArrayDeque<>();
q.offer(1);
q.offer(2);                // add at the back
int first = q.poll();      // take from the front: 1`,
        tipLang: 'python', tip: 'In Python, <code>list.pop(0)</code> is O(n). Use <code>deque.popleft()</code>, which is O(1).'
      },
      {
        t: 'Min-heap: always take the smallest',
        py: `import heapq
heap = []
for value in [5, 1, 4]:
    heapq.heappush(heap, value)
smallest = heapq.heappop(heap)   # 1`,
        java: `PriorityQueue<Integer> pq = new PriorityQueue<>();
for (int value : new int[]{5, 1, 4}) pq.add(value);
int smallest = pq.poll();     // 1`
      },
      {
        t: 'Max-heap: always take the biggest',
        py: `heap = []
for value in [5, 1, 4]:
    heapq.heappush(heap, -value)     # store negatives
biggest = -heapq.heappop(heap)       # 5`,
        java: `PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
for (int value : new int[]{5, 1, 4}) pq.add(value);
int biggest = pq.poll();      // 5`
      }
    ]
  },
  {
    group: 'Binary search and bits',
    items: [
      {
        t: 'First position with value >= x in a sorted list',
        py: `import bisect
marks = [1, 3, 3, 7]                     # must be sorted
first = bisect.bisect_left(marks, 3)     # 1: first position with value >= 3
count = bisect.bisect_right(marks, 3)    # 3: how many values are <= 3`,
        java: `int[] marks = {1, 3, 3, 7};            // must be sorted
int low = 0, high = marks.length;        // the answer is between low and high
while (low < high) {
    int mid = (low + high) / 2;
    if (marks[mid] >= 3) high = mid; else low = mid + 1;
}
// low == 1: the first position with value >= 3`,
        tipLang: 'java', tip: '<code>Arrays.binarySearch</code> in Java returns <i>some</i> matching position when values repeat, not the first one. Write the loop.'
      },
      {
        t: 'Bit operations',
        py: `num = 13                     # binary 1101
odd = num & 1                # 1: the last bit is on, so num is odd
ones = bin(num).count('1')   # 3 bits are on
high = num.bit_length() - 1  # 3: the highest bit that is on
bit2 = (num >> 2) & 1        # 1: bit 2 is on`,
        java: `int num = 13;                                   // binary 1101
int odd = num & 1;                              // 1: the last bit is on, so num is odd
int ones = Integer.bitCount(num);               // 3 bits are on
int high = 31 - Integer.numberOfLeadingZeros(num);  // 3: the highest bit that is on
int bit2 = (num >> 2) & 1;                      // 1: bit 2 is on`,
        tip: 'Put brackets around bit operations. In Java, <code>==</code> is checked before <code>&amp;</code>, so <code>num &amp; 1 == 0</code> does not compile; write <code>(num &amp; 1) == 0</code>. Python reads it the way you mean, but brackets make it clear in both.'
      }
    ]
  }
];
