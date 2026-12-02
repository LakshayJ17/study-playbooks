// Brute force: check every piece s[i..j] letter by letter from both ends, and keep the longest palindrome.
import java.util.*;

public class Main {
    // is s[i..j] a palindrome? compare the two ends, moving inwards
    static boolean isPalindrome(String s, int i, int j) {
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int n = s.length();

        int start = 0, best = 1;           // the best palindrome so far is s[start .. start + best - 1]
        for (int i = 0; i < n; i++) {      // every piece s[i..j]
            for (int j = i; j < n; j++) {
                if (isPalindrome(s, i, j) && j - i + 1 > best) {   // a palindrome, and strictly longer
                    best = j - i + 1;
                    start = i;             // a tie never replaces it, so the earliest start is kept
                }
            }
        }
        System.out.println(s.substring(start, start + best));
    }
}
