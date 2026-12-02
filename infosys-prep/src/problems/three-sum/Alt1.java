import java.util.*;

public class Main {
    // Another way: count each value, then try pairs of values smallest <= middle; the third value is forced.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                    // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        HashMap<Integer, Integer> count = new HashMap<>();   // value -> how many times it appears
        for (int number : numbers) count.put(number, count.getOrDefault(number, 0) + 1);
        List<Integer> values = new ArrayList<>(count.keySet());   // each different value once
        Collections.sort(values);                                 // smallest first

        List<int[]> triplets = new ArrayList<>();
        for (int i = 0; i < values.size(); i++) {
            int smallest = values.get(i);
            for (int j = i; j < values.size(); j++) {
                int middle = values.get(j);
                int largest = -smallest - middle;    // the third number is forced: the three must add up to 0
                if (largest < middle) break;         // we only build smallest <= middle <= largest
                if (!count.containsKey(largest)) continue;
                boolean enough;                      // a value used twice needs two copies, three times needs three
                if (smallest == middle && middle == largest) enough = count.get(smallest) >= 3;
                else if (smallest == middle) enough = count.get(smallest) >= 2;
                else if (middle == largest) enough = count.get(middle) >= 2;
                else enough = true;                  // three different values: one copy each is enough
                if (enough) triplets.add(new int[]{smallest, middle, largest});
            }
        }

        StringBuilder lines = new StringBuilder();
        lines.append(triplets.size()).append('\n');
        for (int[] triplet : triplets) {
            lines.append(triplet[0]).append(' ').append(triplet[1]).append(' ').append(triplet[2]).append('\n');
        }
        System.out.print(lines);
    }
}
