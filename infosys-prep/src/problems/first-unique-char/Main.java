import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String word = br.readLine().trim();      // one word, no spaces

        // pass 1: count[letter] = how many times this character appears (a char is a number, 'a' = 97)
        int[] count = new int[256];
        for (char letter : word.toCharArray()) count[letter]++;

        // pass 2: walk the word again, in word order; the first character with count 1 wins
        String answer = "-1";                    // stays -1 if every character repeats
        for (char letter : word.toCharArray()) {
            if (count[letter] == 1) {
                answer = String.valueOf(letter);
                break;
            }
        }
        System.out.println(answer);
    }
}
