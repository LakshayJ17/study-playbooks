import java.util.*;

public class Main {
    // Another way: use the 26 letter counts as the key instead of the sorted letters (no sorting of each word).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many words
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }

        LinkedHashMap<String, List<String>> groups = new LinkedHashMap<>();
        for (String word : words) {
            int[] counts = new int[26];            // counts[0] = how many a's, counts[1] = how many b's, ...
            for (char letter : word.toCharArray()) counts[letter - 'a']++;
            String key = Arrays.toString(counts);  // the counts written as text, e.g. "[1, 0, 0, 0, 1, ...]"
            if (!groups.containsKey(key)) {
                groups.put(key, new ArrayList<>());
            }
            groups.get(key).add(word);
        }

        StringBuilder out = new StringBuilder();
        for (List<String> group : groups.values()) {
            out.append(String.join(" ", group)).append('\n');
        }
        System.out.print(out);
    }
}
