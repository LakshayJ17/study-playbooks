import java.util.*;

public class Main {
    // Another way: use the 26 letter counts as the key instead of the sorted letters (no sorting of each word).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        LinkedHashMap<String, List<String>> groups = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            String w = sc.next();
            int[] count = new int[26];             // count[0] = how many a's, count[1] = how many b's, ...
            for (char ch : w.toCharArray()) count[ch - 'a']++;
            String key = Arrays.toString(count);   // the counts written as text, e.g. "[1, 0, 0, 0, 1, ...]"
            if (!groups.containsKey(key)) {
                groups.put(key, new ArrayList<>());
            }
            groups.get(key).add(w);
        }

        StringBuilder out = new StringBuilder();
        for (List<String> g : groups.values()) {
            out.append(String.join(" ", g)).append('\n');
        }
        System.out.print(out);
    }
}
