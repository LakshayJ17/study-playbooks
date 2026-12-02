import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String word = st.nextToken();      // the word (no spaces inside)
        int n = word.length();             // how many letters

        int start = 0, longest = 1;        // the best palindrome so far starts at start and has longest letters
        for (int centre = 0; centre < n; centre++) {
            for (int gap = 0; gap < 2; gap++) {   // gap = 0: middle on a letter (odd length); gap = 1: middle between two letters (even)
                int left = centre, right = centre + gap;
                while (left >= 0 && right < n && word.charAt(left) == word.charAt(right)) {   // both ends match: grow
                    left--;
                    right++;
                }
                // the loop stopped one step too far on each side, so the palindrome is word[left+1 .. right-1]
                if (right - left - 1 > longest) {   // strictly longer only, so a tie keeps the earlier start
                    longest = right - left - 1;
                    start = left + 1;
                }
            }
        }

        System.out.println(word.substring(start, start + longest));
    }
}
