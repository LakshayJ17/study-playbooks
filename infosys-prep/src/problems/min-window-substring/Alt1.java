import java.util.*;

public class Main {
    // Another way: binary search on the window size; check each size with a fixed-size sliding window.

    // start of the leftmost window of this size that covers t, or -1 if there is none
    static int firstWindow(String s, String t, int size) {
        int[] need = new int[128];
        for (char ch : t.toCharArray()) need[ch]++;
        int missing = t.length();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (need[ch] > 0) missing--;
            need[ch]--;
            if (i >= size) {                     // keep exactly `size` characters: s[i-size] leaves
                char gone = s.charAt(i - size);
                need[gone]++;
                if (need[gone] > 0) missing++;
            }
            if (i >= size - 1 && missing == 0) return i - size + 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        // if a window of some size works, every bigger size works too, so binary search the smallest size
        int lo = t.length(), hi = s.length();
        if (lo > hi || firstWindow(s, t, hi) == -1) {
            System.out.println(-1);
            return;
        }
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (firstWindow(s, t, mid) != -1) hi = mid;   // mid is enough: the answer is mid or smaller
            else lo = mid + 1;                            // mid is too short
        }
        int start = firstWindow(s, t, lo);
        System.out.println(s.substring(start, start + lo));
    }
}
