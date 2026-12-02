// Brute force: for each character, scan the whole word to count it; the first with count 1 wins.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();

        for (int i = 0; i < s.length(); i++) {
            // count s.charAt(i) by scanning the whole word again
            int times = 0;
            for (int j = 0; j < s.length(); j++) {
                if (s.charAt(j) == s.charAt(i)) times++;
            }
            if (times == 1) {
                System.out.println(s.charAt(i));   // the first character (in word order) that appears once
                return;
            }
        }
        System.out.println(-1);
    }
}
