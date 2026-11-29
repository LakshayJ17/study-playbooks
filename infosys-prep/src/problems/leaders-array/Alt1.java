import java.util.*;

public class Main {
    // Another way: walk left to right with a stack; each new x knocks out the candidates that are not bigger than it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        ArrayList<Integer> stack = new ArrayList<>();   // candidates for leader; the top is the last item
        for (int x : a) {
            // x stands to the right of these and is at least as big, so they can no longer be leaders
            while (!stack.isEmpty() && stack.get(stack.size() - 1) <= x) {
                stack.remove(stack.size() - 1);
            }
            stack.add(x);                                // x has nothing bigger to its right yet: a candidate
        }

        StringBuilder out = new StringBuilder();         // the survivors, bottom to top, are the leaders in order
        for (int j = 0; j < stack.size(); j++) {
            if (j > 0) out.append(' ');
            out.append(stack.get(j));
        }
        System.out.println(out);
    }
}
