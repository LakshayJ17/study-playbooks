import java.util.*;

public class Main {
    // Another way: sort the letters of both words; anagrams become exactly the same string.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        char[] sortedS = s.toCharArray();
        char[] sortedT = t.toCharArray();
        Arrays.sort(sortedS);                    // listen -> eilnst
        Arrays.sort(sortedT);                    // silent -> eilnst
        System.out.println(Arrays.equals(sortedS, sortedT) ? "YES" : "NO");   // also checks the lengths
    }
}
