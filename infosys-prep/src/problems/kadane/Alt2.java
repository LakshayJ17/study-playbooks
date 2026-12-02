import java.util.*;

public class Main {
    // Another way: divide and conquer. The best block is in the left half, in the right half, or crosses the middle.
    static long[] numbers;

    static long bestIn(int start, int end) {   // best total of a block inside positions start..end
        if (start == end) return numbers[start];
        int mid = (start + end) / 2;

        // best block that crosses the middle: best part ending at mid + best part starting at mid + 1
        long total = 0, left = numbers[mid];
        for (int i = mid; i >= start; i--) { total += numbers[i]; left = Math.max(left, total); }
        total = 0;
        long right = numbers[mid + 1];
        for (int i = mid + 1; i <= end; i++) { total += numbers[i]; right = Math.max(right, total); }

        // the best block lies wholly in the left half, wholly in the right half, or crosses the middle
        return Math.max(Math.max(bestIn(start, mid), bestIn(mid + 1, end)), left + right);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        numbers = new long[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextLong();
        System.out.println(bestIn(0, n - 1));
    }
}
