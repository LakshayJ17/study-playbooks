import java.util.*;

public class Main {
    // Another way: start from the sorted word and keep making the next word in dictionary order (next permutation).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        char[] letters = s.toCharArray();
        Arrays.sort(letters);                           // the smallest word: its letters in sorted order
        int n = letters.length;
        StringBuilder out = new StringBuilder();
        out.append(letters).append('\n');

        while (true) {
            // step 1: from the right, find the first i with letters[i] < letters[i + 1]
            int i = n - 2;
            while (i >= 0 && letters[i] >= letters[i + 1]) i--;
            if (i < 0) break;                           // the letters fall all the way: this was the last word
            // step 2: from the right, find the first j with letters[j] > letters[i], and swap them
            int j = n - 1;
            while (letters[j] <= letters[i]) j--;
            char t = letters[i]; letters[i] = letters[j]; letters[j] = t;
            // step 3: reverse the part after i, so that part becomes as small as possible
            for (int lo = i + 1, hi = n - 1; lo < hi; lo++, hi--) {
                t = letters[lo]; letters[lo] = letters[hi]; letters[hi] = t;
            }
            out.append(letters).append('\n');
        }
        System.out.print(out);                          // one print for up to 40,320 lines
    }
}
