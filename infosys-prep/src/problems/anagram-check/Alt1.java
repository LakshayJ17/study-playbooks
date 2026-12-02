import java.util.*;

public class Main {
    // Another way: sort the letters of both words; anagrams become exactly the same string.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String first = sc.next();
        String second = sc.next();

        char[] sortedFirst = first.toCharArray();
        char[] sortedSecond = second.toCharArray();
        Arrays.sort(sortedFirst);                // listen -> eilnst
        Arrays.sort(sortedSecond);               // silent -> eilnst
        System.out.println(Arrays.equals(sortedFirst, sortedSecond) ? "YES" : "NO");   // also checks the lengths
    }
}
