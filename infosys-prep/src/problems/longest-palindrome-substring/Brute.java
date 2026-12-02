// Brute force: check every piece word[i..j] letter by letter from both ends, and keep the longest palindrome.
import java.util.*;

public class Main {
    // is word[i..j] a palindrome? compare the two ends, moving inwards
    static boolean isPalindrome(String word, int i, int j) {
        while (i < j) {
            if (word.charAt(i) != word.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        int n = word.length();             // how many letters

        int start = 0, longest = 1;        // the best palindrome so far starts at start and has longest letters
        for (int i = 0; i < n; i++) {      // every piece word[i..j]
            for (int j = i; j < n; j++) {
                if (isPalindrome(word, i, j) && j - i + 1 > longest) {   // a palindrome, and strictly longer
                    longest = j - i + 1;
                    start = i;             // a tie never replaces it, so the earliest start is kept
                }
            }
        }
        System.out.println(word.substring(start, start + longest));
    }
}
