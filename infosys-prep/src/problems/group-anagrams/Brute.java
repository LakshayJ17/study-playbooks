// Brute force: compare each word that has no group yet with every later word.
import java.util.*;

public class Main {
    // anagrams have the same count of every letter a..z
    static boolean sameLetters(String first, String second) {
        int[] counts = new int[26];
        for (char letter : first.toCharArray()) counts[letter - 'a']++;    // +1 for each letter of the first word
        for (char letter : second.toCharArray()) counts[letter - 'a']--;   // -1 for each letter of the second word
        for (int count : counts) {
            if (count != 0) return false;      // this letter did not cancel out
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many words
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();

        boolean[] used = new boolean[n];       // used[j] = true once word j has a group
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            StringBuilder group = new StringBuilder(words[i]);   // word i starts a new group
            used[i] = true;
            for (int j = i + 1; j < n; j++) {  // compare it with every later word that has no group
                if (!used[j] && sameLetters(words[i], words[j])) {
                    group.append(' ').append(words[j]);
                    used[j] = true;
                }
            }
            out.append(group).append('\n');
        }
        System.out.print(out);
    }
}
