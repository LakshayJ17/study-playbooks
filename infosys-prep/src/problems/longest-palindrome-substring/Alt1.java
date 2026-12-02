import java.util.*;

public class Main {
    // Another way: a DP table; palindrome[i][j] says whether word[i..j] is a palindrome, filled from short pieces to long ones.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        int n = word.length();                    // how many letters

        boolean[][] palindrome = new boolean[n][n];   // palindrome[i][j] is true when word[i..j] reads the same both ways
        for (int i = 0; i < n; i++) palindrome[i][i] = true;   // one letter is always a palindrome
        int start = 0, longest = 1;
        for (int length = 2; length <= n; length++) {   // short pieces first, so palindrome[i+1][j-1] is ready
            for (int i = 0; i + length - 1 < n; i++) {  // i from left to right, so a tie keeps the earlier start
                int j = i + length - 1;
                // word[i..j] is a palindrome when its two ends match and the inside word[i+1..j-1] is one
                if (word.charAt(i) == word.charAt(j) && (length == 2 || palindrome[i + 1][j - 1])) {
                    palindrome[i][j] = true;
                    if (length > longest) {
                        longest = length;
                        start = i;
                    }
                }
            }
        }

        System.out.println(word.substring(start, start + longest));
    }
}
