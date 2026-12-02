import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static String next() throws IOException {   // the next word of the input, whatever line it is on
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());       // how many words
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = next();
        }

        // groups: key -> the words whose sorted letters equal key, in input order.
        // LinkedHashMap keeps the keys in the order they were first added.
        LinkedHashMap<String, List<String>> groups = new LinkedHashMap<>();
        for (String word : words) {
            char[] letters = word.toCharArray();
            Arrays.sort(letters);
            String key = new String(letters);  // anagrams give the same key: "eat", "tea", "ate" all give "aet"
            if (!groups.containsKey(key)) {
                groups.put(key, new ArrayList<>());   // a new group
            }
            groups.get(key).add(word);
        }

        // groups in the order their first word appeared; words inside a group in input order
        StringBuilder out = new StringBuilder();
        for (List<String> group : groups.values()) {
            out.append(String.join(" ", group)).append('\n');
        }
        System.out.print(out);
    }
}
