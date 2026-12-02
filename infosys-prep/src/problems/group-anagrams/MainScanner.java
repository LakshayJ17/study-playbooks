import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }

        // key -> the words with exactly those letters; LinkedHashMap keeps keys in the order first added
        LinkedHashMap<String, List<String>> groups = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            String w = words[i];
            char[] letters = w.toCharArray();
            Arrays.sort(letters);
            String key = new String(letters);   // anagrams give the same key: "eat", "tea", "ate" all give "aet"
            if (!groups.containsKey(key)) {
                groups.put(key, new ArrayList<>());   // a new group
            }
            groups.get(key).add(w);
        }

        // groups in the order their first word appeared; words inside a group in input order
        StringBuilder out = new StringBuilder();
        for (List<String> g : groups.values()) {
            out.append(String.join(" ", g)).append('\n');
        }
        System.out.print(out);
    }
}
