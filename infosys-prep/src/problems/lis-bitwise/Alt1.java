// Another way: list the bit lengths, then find their longest strictly increasing run with "tails" and binary search.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextLong();

        // Same key fact as the main code: a valid chain is one whose bit lengths strictly increase.
        // So the answer is the longest strictly increasing subsequence of the bit lengths.
        int[] tails = new int[n];   // tails[k] = smallest bit length that can end a valid chain of length k + 1
        int size = 0;               // how many tails are in use (the longest chain so far)

        for (long number : numbers) {
            int bits = 64 - Long.numberOfLeadingZeros(number);   // bit length: 12 -> 4, 0 -> 0
            // binary search: spot = first tail >= bits (an equal bit length cannot come next)
            int low = 0, high = size;
            while (low < high) {
                int mid = (low + high) / 2;
                if (tails[mid] < bits) low = mid + 1; else high = mid;
            }
            int spot = low;
            tails[spot] = bits;          // bits ends a chain of length spot + 1 at the lowest bit length yet
            if (spot == size) size++;    // bits beat every tail: the longest chain grew by 1
        }

        System.out.println(size);
    }
}
