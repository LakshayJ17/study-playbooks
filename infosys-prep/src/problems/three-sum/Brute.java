// Brute force: try every three positions first < second < third and keep each zero-sum triplet once
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                             // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }
        Arrays.sort(numbers);                             // so every triplet comes out smallest number first

        Set<String> seen = new HashSet<>();               // triplets already kept, as text, like "-2 -1 3"
        List<int[]> triplets = new ArrayList<>();
        for (int first = 0; first < n; first++)
            for (int second = first + 1; second < n; second++)
                for (int third = second + 1; third < n; third++)
                    if (numbers[first] + numbers[second] + numbers[third] == 0
                            && seen.add(numbers[first] + " " + numbers[second] + " " + numbers[third]))
                        triplets.add(new int[]{numbers[first], numbers[second], numbers[third]});

        // smallest triplet first: compare the first numbers, then the second (the third is then fixed)
        triplets.sort((one, other) -> one[0] != other[0] ? Integer.compare(one[0], other[0]) : Integer.compare(one[1], other[1]));
        StringBuilder lines = new StringBuilder();
        lines.append(triplets.size()).append('\n');
        for (int[] triplet : triplets) {
            lines.append(triplet[0]).append(' ').append(triplet[1]).append(' ').append(triplet[2]).append('\n');
        }
        System.out.print(lines);
    }
}
