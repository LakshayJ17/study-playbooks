import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;     // how many numbers (even)
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            numbers[i] = (int) in.nval;
        }
        int largest = 0;
        for (int number : numbers) largest = Math.max(largest, number);
        int budget = n / 2;                    // we may pick at most this many numbers

        // every XOR of these numbers is below limit = 2^bits (the next power of two above the largest number)
        int limit = 1, bits = 0;
        while (limit <= largest) { limit *= 2; bits++; }

        // Shortcut: any XOR that can be made at all needs at most `bits` numbers.
        // So if the budget is at least `bits`, the budget never stops us: find every reachable XOR.
        if (budget >= bits) {
            HashSet<Integer> reachable = new HashSet<>();
            reachable.add(0);
            for (int number : numbers) {
                if (!reachable.contains(number)) {     // it adds new values only if it is not reachable yet
                    List<Integer> added = new ArrayList<>();
                    for (int value : reachable) added.add(value ^ number);
                    reachable.addAll(added);
                }
            }
            System.out.println(Collections.max(reachable));
            return;
        }

        int impossible = n + 1;                // "cannot be made": more numbers than we have
        int[] fewest = new int[limit];         // fewest[value] = fewest numbers whose XOR is value
        Arrays.fill(fewest, impossible);
        fewest[0] = 0;                         // choosing nothing gives 0

        int[] updated = new int[limit];
        for (int number : numbers) {
            // skip this number (keep fewest[value]) or take it on top of value ^ number
            for (int value = 0; value < limit; value++) updated[value] = Math.min(fewest[value], fewest[value ^ number] + 1);
            int[] old = fewest; fewest = updated; updated = old;   // swap, so the old array is reused next time
        }

        int answer = 0;
        for (int value = limit - 1; value >= 1; value--) {   // largest value first; at least one number
            if (fewest[value] <= budget) { answer = value; break; }
        }
        System.out.println(answer);
    }
}
