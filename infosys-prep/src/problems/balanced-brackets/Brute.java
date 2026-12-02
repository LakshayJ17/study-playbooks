// Brute force: keep deleting side-by-side pairs (), [] and {}; balanced means nothing is left.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String brackets = sc.nextLine().trim();

        while (true) {
            String shorter = brackets.replace("()", "").replace("[]", "").replace("{}", "");
            if (shorter.equals(brackets)) break;    // nothing was deleted in this round: stop
            brackets = shorter;
        }

        // a balanced string shrinks to nothing
        System.out.println(brackets.isEmpty() ? "YES" : "NO");
    }
}
