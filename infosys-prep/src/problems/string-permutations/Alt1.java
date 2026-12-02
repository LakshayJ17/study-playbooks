import java.util.*;

public class Main {
    // Another way: start from the sorted word and keep making the next word in dictionary order (next permutation).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        char[] letters = word.toCharArray();
        Arrays.sort(letters);                           // the smallest word: its letters in sorted order
        int n = letters.length;                         // how many letters
        StringBuilder words = new StringBuilder();
        words.append(letters).append('\n');

        while (true) {
            // step 1: from the right, find the first position i with letters[i] < letters[i + 1]
            int i = n - 2;
            while (i >= 0 && letters[i] >= letters[i + 1]) i--;
            if (i < 0) break;                           // the letters only go down: this was the last word
            // step 2: from the right, find the first position j with letters[j] > letters[i], and swap them
            int j = n - 1;
            while (letters[j] <= letters[i]) j--;
            char saved = letters[i]; letters[i] = letters[j]; letters[j] = saved;
            // step 3: reverse the part after i, so that part becomes as small as possible
            for (int left = i + 1, right = n - 1; left < right; left++, right--) {
                saved = letters[left]; letters[left] = letters[right]; letters[right] = saved;
            }
            words.append(letters).append('\n');
        }
        System.out.print(words);                        // one print for up to 40,320 lines
    }
}
