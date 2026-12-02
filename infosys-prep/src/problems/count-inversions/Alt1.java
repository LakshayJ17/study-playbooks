import java.util.*;

public class Main {
    // Another way: walk left to right with a Fenwick tree, counting earlier numbers that are bigger than numbers[i].
    static int m;                             // m = how many different values
    static int[] tree;                        // Fenwick tree: counts how many numbers of each rank we have seen

    static void add(int rank) {               // one more number with this rank
        while (rank <= m) {
            tree[rank] += 1;
            rank += rank & -rank;
        }
    }

    static int countUpTo(int rank) {          // how many seen numbers have rank 1 .. rank
        int total = 0;
        while (rank > 0) {
            total += tree[rank];
            rank -= rank & -rank;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        // give each different value a rank 1, 2, 3, ... (smallest value = rank 1), so the tree stays small
        int[] values = Arrays.stream(numbers).distinct().sorted().toArray();
        m = values.length;
        tree = new int[m + 1];

        long inversions = 0;                  // up to about 5 * 10^9, too big for int
        for (int i = 0; i < n; i++) {         // walk left to right; i numbers are already in the tree
            int rank = Arrays.binarySearch(values, numbers[i]) + 1;
            int notBigger = countUpTo(rank);  // earlier numbers that are <= numbers[i]
            inversions += i - notBigger;      // the other earlier numbers are bigger: inversions
            add(rank);
        }
        System.out.println(inversions);
    }
}
