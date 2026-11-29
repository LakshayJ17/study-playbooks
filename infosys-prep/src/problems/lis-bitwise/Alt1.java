// Another way: list the bit lengths, then find their longest strictly increasing run with "tails" and binary search.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        // Same key fact as the main code: a valid chain is one whose bit lengths strictly increase.
        // So the answer is the longest strictly increasing subsequence of the bit lengths.
        int[] tails = new int[n];   // tails[k] = smallest bit length that can end a valid chain of length k + 1
        int size = 0;               // how many tails are in use (the longest chain so far)

        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            int L = 64 - Long.numberOfLeadingZeros(x);   // bit length: 12 -> 4, 0 -> 0
            // binary search: pos = first tail >= L (an equal L cannot come next)
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (tails[mid] < L) lo = mid + 1; else hi = mid;
            }
            int pos = lo;
            tails[pos] = L;            // L ends a chain of length pos + 1 at the lowest bit length yet
            if (pos == size) size++;   // L beat every tail: the longest chain grew by 1
        }

        System.out.println(size);
    }
}
