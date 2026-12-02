import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                    // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }
        Arrays.sort(numbers);                    // sort first: the pointers need it, and repeats sit side by side

        List<int[]> triplets = new ArrayList<>();   // the different triplets found, smallest first
        for (int i = 0; i < n - 2; i++) {        // i = position of the first number of the triplet
            if (i > 0 && numbers[i] == numbers[i - 1]) continue;   // same first number as before: same triplets
            int left = i + 1, right = n - 1;     // the other two numbers come from positions left and right
            while (left < right) {
                int total = numbers[i] + numbers[left] + numbers[right];
                if (total < 0) {
                    left++;                      // too small: only a bigger middle number can help
                } else if (total > 0) {
                    right--;                     // too big: only a smaller last number can help
                } else {
                    triplets.add(new int[]{numbers[i], numbers[left], numbers[right]});
                    left++;
                    right--;
                    while (left < right && numbers[left] == numbers[left - 1]) left++;   // skip copies of the middle number
                }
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
