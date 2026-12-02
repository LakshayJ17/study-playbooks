// Brute force: keep deleting side-by-side pairs (), [] and {}; balanced means nothing is left.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNext() ? sc.next() : "";

        // keep deleting side-by-side pairs (), [] and {} until none is left
        while (true) {
            String shorter = s.replace("()", "").replace("[]", "").replace("{}", "");
            if (shorter.equals(s)) break;        // nothing was deleted in this round: stop
            s = shorter;
        }

        // a balanced string shrinks to nothing
        System.out.println(s.isEmpty() ? "YES" : "NO");
    }
}
