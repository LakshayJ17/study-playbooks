// Brute force: for each character, scan the whole word to count it; the first with count 1 wins.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();

        for (int i = 0; i < word.length(); i++) {      // i = position of the character we test
            // count word.charAt(i) by scanning the whole word again
            int times = 0;
            for (int j = 0; j < word.length(); j++) {
                if (word.charAt(j) == word.charAt(i)) times++;
            }
            if (times == 1) {
                System.out.println(word.charAt(i));    // the first character (in word order) that appears once
                return;
            }
        }
        System.out.println(-1);
    }
}
