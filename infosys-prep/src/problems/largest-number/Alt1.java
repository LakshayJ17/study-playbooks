import java.util.*;

public class Main {
    // Another way: give each number a key (its digits repeated to a fixed length) and sort the keys biggest first.
    static String key(String number, int keyLength) {   // "3" -> "3333", "30" -> "3030" when keyLength = 4
        StringBuilder repeated = new StringBuilder();
        while (repeated.length() < keyLength) repeated.append(number);
        return repeated.substring(0, keyLength);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        String[] numbers = new String[n];
        int longest = 0;
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.next();                        // keep them as strings
            longest = Math.max(longest, numbers[i].length());
        }
        int keyLength = 2 * longest;   // long enough to see any difference between two numbers

        String[][] pairs = new String[n][];            // pairs[i] = { key, number }
        for (int i = 0; i < n; i++) pairs[i] = new String[] { key(numbers[i], keyLength), numbers[i] };
        Arrays.sort(pairs, (first, second) -> second[0].compareTo(first[0]));   // biggest key first

        StringBuilder result = new StringBuilder();
        for (String[] pair : pairs) result.append(pair[1]);

        if (result.charAt(0) == '0') System.out.println("0");   // every number was 0
        else System.out.println(result);
    }
}
