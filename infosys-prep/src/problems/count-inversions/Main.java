import java.io.*;
import java.util.*;

public class Main {
    // sorts a[lo..hi-1] and returns the number of inversions inside it
    static long sortCount(int[] a, int[] temp, int lo, int hi) {
        if (hi - lo <= 1) return 0;           // 0 or 1 number: nothing can be out of order
        int mid = (lo + hi) / 2;
        long inv = sortCount(a, temp, lo, mid) + sortCount(a, temp, mid, hi);   // pairs inside each half

        // merge the two sorted halves, and count the pairs that cross the middle
        int i = lo, j = mid, k = lo;
        while (i < mid && j < hi) {
            if (a[i] <= a[j]) {
                temp[k] = a[i];               // the left number is not bigger: no inversion here
                i++;
            } else {
                temp[k] = a[j];
                j++;
                inv += mid - i;               // a[j] is smaller than a[i] AND every number after it in the left half
            }
            k++;
        }
        while (i < mid) temp[k++] = a[i++];   // copy what is left of the left half
        while (j < hi) temp[k++] = a[j++];    // copy what is left of the right half
        for (int t = lo; t < hi; t++) a[t] = temp[t];   // a[lo..hi-1] is now sorted
        return inv;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int[] a = new int[n];
        for (int t = 0; t < n; t++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // the numbers may span lines
            a[t] = Integer.parseInt(st.nextToken());
        }
        int[] temp = new int[n];              // one shared helper array for every merge
        System.out.println(sortCount(a, temp, 0, n));   // long: up to about 5 * 10^9
    }
}
