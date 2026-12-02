import java.util.*;

public class Main {
    // Another way: walk left to right with a stack; each new number knocks out the candidates that are not bigger than it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();

        ArrayList<Integer> stack = new ArrayList<>();   // candidates for leader; the top is the last item
        for (int number : numbers) {
            // this number stands to the right of these and is at least as big, so they can no longer be leaders
            while (!stack.isEmpty() && stack.get(stack.size() - 1) <= number) {
                stack.remove(stack.size() - 1);
            }
            stack.add(number);                           // nothing bigger is to its right yet: a candidate
        }

        StringBuilder out = new StringBuilder();         // the survivors, bottom to top, are the leaders in order
        for (int leader : stack) {
            if (out.length() > 0) out.append(' ');
            out.append(leader);
        }
        System.out.println(out);
    }
}
