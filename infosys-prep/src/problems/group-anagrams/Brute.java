// Brute force: compare each ungrouped word with every later word by letter counts.
import java.util.*;

public class Main {
    // anagrams have the same count of every letter a..z
    static boolean sameLetters(String a, String b) {
        int[] count = new int[26];
        for (char ch : a.toCharArray()) count[ch - 'a']++;
        for (char ch : b.toCharArray()) count[ch - 'a']--;
        for (int c : count) {
            if (c != 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();

        boolean[] used = new boolean[n];   // used[j] = word j already has a group
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            StringBuilder group = new StringBuilder(words[i]);   // word i starts a new group
            used[i] = true;
            for (int j = i + 1; j < n; j++) {   // compare it with every later word that has no group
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
