import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";   // the whole line, spaces and signs included

        int lo = 0, hi = s.length() - 1;        // one pointer at each end
        while (lo < hi) {
            if (!Character.isLetterOrDigit(s.charAt(lo))) {
                lo++;                           // a space or a sign on the left: skip it
            } else if (!Character.isLetterOrDigit(s.charAt(hi))) {
                hi--;                           // a space or a sign on the right: skip it
            } else if (Character.toLowerCase(s.charAt(lo)) != Character.toLowerCase(s.charAt(hi))) {
                System.out.println("NO");       // two real characters that differ: not a palindrome
                return;
            } else {
                lo++;                           // this pair matches: move both pointers inwards
                hi--;
            }
        }
        System.out.println("YES");
    }
}
