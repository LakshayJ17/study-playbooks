// Brute force: for each letter of the first word, find and cross out an unused copy of it in the second word.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String first = sc.next();
        String second = sc.next();

        if (first.length() != second.length()) {
            System.out.println("NO");            // different lengths can never use the same letters
            return;
        }

        boolean[] used = new boolean[second.length()];   // used[j] becomes true once second[j] is crossed out
        for (char letter : first.toCharArray()) {
            boolean found = false;
            for (int j = 0; j < second.length(); j++) {   // walk the second word to find an unused copy of letter
                if (!used[j] && second.charAt(j) == letter) {
                    used[j] = true;              // cross it out so it is not used twice
                    found = true;
                    break;
                }
            }
            if (!found) {
                System.out.println("NO");        // this letter has no partner left in the second word
                return;
            }
        }
        System.out.println("YES");               // every letter of the first word found its own partner
    }
}
