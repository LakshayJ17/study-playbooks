/* Lab 04 · Everyday Java for the backend

What it shows: records, interfaces, List, Set and Map, the equals and hashCode bug,
  immutability, exceptions, streams, Optional and generics, all run on six orders.
Run it:  java 04_java_collections.java
Needs:   Java 17 or newer (the free JDK)
*/
import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;

public class JavaCollectionsLab {

    // A record: a small immutable data class. Java writes the constructor,
    // the accessors id(), customer() ..., equals, hashCode and toString for us.
    record Order(int id, String customer, int amount, String status) {}

    // An interface (a promise of what can be done) and two classes that keep it
    interface PaymentMethod {
        String name();
        int fee(int amount);
    }
    static class Upi implements PaymentMethod {
        public String name() { return "UPI"; }
        public int fee(int amount) { return 0; }
    }
    static class Card implements PaymentMethod {
        public String name() { return "Card"; }
        public int fee(int amount) { return amount * 2 / 100; }   // 2 percent
    }

    // A map key WITHOUT equals and hashCode: the classic HashMap bug
    static class BrokenKey {
        final int customerId, productId;
        BrokenKey(int customerId, int productId) { this.customerId = customerId; this.productId = productId; }
    }
    // The same key as a record: equals and hashCode compare the values
    record CartKey(int customerId, int productId) {}

    // Our own unchecked exception (it extends RuntimeException)
    static class OrderNotFoundException extends RuntimeException {
        OrderNotFoundException(int id) { super("Order " + id + " not found"); }
    }

    // Something that must always be closed, like a file or a database connection
    static class AuditLog implements AutoCloseable {
        AuditLog() { System.out.println("  audit log opened"); }
        void write(String line) { System.out.println("  audit: " + line); }
        @Override public void close() { System.out.println("  audit log closed"); }
    }

    // A generic record: one page of results of ANY type T
    record Page<T>(List<T> items, int totalItems) {}

    static <T> Page<T> firstPage(List<T> all, int size) {
        return new Page<>(List.copyOf(all.subList(0, Math.min(size, all.size()))), all.size());
    }

    static Order findOrder(Map<Integer, Order> byId, int id) {
        Order o = byId.get(id);
        if (o == null) throw new OrderNotFoundException(id);
        return o;
    }

    static void loadPrices(String file) throws IOException {     // "throws": a checked exception
        throw new IOException(file + " is missing (simulated)");
    }

    static void title(String t) { System.out.println("\n== " + t + " =="); }

    public static void main(String[] args) {
        List<Order> orders = List.of(
            new Order(101, "Asha", 950, "delivered"),
            new Order(102, "Rahul", 1059, "delivered"),
            new Order(103, "Asha", 1999, "shipped"),
            new Order(104, "Sana", 1299, "cancelled"),
            new Order(105, "Vikram", 1347, "delivered"),
            new Order(106, "Rahul", 1199, "placed"));

        title("1. Records");
        Order first = orders.get(0);
        System.out.println("first order: " + first);
        System.out.println("first.amount() = " + first.amount());
        System.out.println("equal to a new Order with the same values? " + first.equals(new Order(101, "Asha", 950, "delivered")));

        title("2. Interfaces");
        for (PaymentMethod m : List.of(new Upi(), new Card()))
            System.out.println(m.name() + " fee on Rs 950 = Rs " + m.fee(950));

        title("3. List, Set and Map");
        List<String> names = new ArrayList<>();
        for (Order o : orders) names.add(o.customer());
        System.out.println("List keeps order and duplicates: " + names);
        Set<String> unique = new LinkedHashSet<>(names);          // LinkedHashSet keeps first-seen order
        System.out.println("Set removes duplicates: " + unique + " (" + unique.size() + " customers)");
        Map<String, Integer> orderCount = new TreeMap<>();        // TreeMap keeps keys sorted
        for (Order o : orders) orderCount.merge(o.customer(), 1, Integer::sum);
        System.out.println("Map customer -> number of orders: " + orderCount);
        Map<Integer, Order> byId = new HashMap<>();
        for (Order o : orders) byId.put(o.id(), o);
        System.out.println("byId.get(104) = " + byId.get(104) + "   (one step, no loop)");

        title("4. equals and hashCode");
        Map<BrokenKey, Integer> broken = new HashMap<>();
        broken.put(new BrokenKey(1, 3), 2);
        System.out.println("BrokenKey(1, 3) -> " + broken.get(new BrokenKey(1, 3)) + "   (a new object counts as a different key)");
        Map<CartKey, Integer> cart = new HashMap<>();
        cart.put(new CartKey(1, 3), 2);
        System.out.println("CartKey(1, 3)   -> " + cart.get(new CartKey(1, 3)) + "      (records compare values)");
        System.out.println("same hashCode for equal CartKeys? " + (new CartKey(1, 3).hashCode() == new CartKey(1, 3).hashCode()));

        title("5. Immutability");
        try {
            orders.add(new Order(107, "Meera", 1099, "delivered"));
        } catch (UnsupportedOperationException e) {
            System.out.println("List.of(...) cannot change: add() threw UnsupportedOperationException");
        }
        String shop = "shop";
        String loud = shop.toUpperCase();
        System.out.println("Strings never change: shop = " + shop + ", loud = " + loud);

        title("6. Exceptions and try-with-resources");
        try (AuditLog log = new AuditLog()) {
            log.write("looking for order 999");
            Order o = findOrder(byId, 999);
            log.write("found " + o);                               // never reached
        } catch (OrderNotFoundException e) {
            System.out.println("  caught (after the log was closed): " + e.getMessage());
        }
        try {
            loadPrices("prices.csv");
        } catch (IOException e) {                                  // the compiler forces this catch
            System.out.println("  checked exception handled: " + e.getMessage());
        }

        title("7. Streams: filter, map, collect");
        for (Order o : orders)
            System.out.println("  " + o.id() + " " + o.status() + (o.status().equals("delivered") ? "  -> keep, amount " + o.amount() : "  -> skip"));
        int deliveredTotal = orders.stream()
            .filter(o -> o.status().equals("delivered"))
            .mapToInt(Order::amount)
            .sum();
        System.out.println("total of delivered orders = Rs " + deliveredTotal);
        List<Integer> bigOrders = orders.stream()
            .filter(o -> o.amount() > 1200)
            .sorted(Comparator.comparingInt(Order::amount).reversed())
            .map(Order::id)
            .collect(Collectors.toList());
        System.out.println("ids of orders above Rs 1200, biggest first = " + bigOrders);
        Map<String, Integer> spend = orders.stream()
            .collect(Collectors.groupingBy(Order::customer, TreeMap::new, Collectors.summingInt(Order::amount)));
        System.out.println("spend per customer = " + spend);

        title("8. Optional");
        Optional<Order> found = orders.stream().filter(o -> o.id() == 104).findFirst();
        Optional<Order> missing = orders.stream().filter(o -> o.id() == 999).findFirst();
        System.out.println("status of 104 = " + found.map(Order::status).orElse("unknown"));
        System.out.println("status of 999 = " + missing.map(Order::status).orElse("unknown"));
        System.out.println("missing.isPresent() = " + missing.isPresent());

        title("9. Generics");
        Page<Order> page = firstPage(orders, 2);
        System.out.println("page of orders: " + page.items().size() + " of " + page.totalItems()
            + ", ids " + page.items().stream().map(Order::id).collect(Collectors.toList()));
        Page<String> namePage = firstPage(List.copyOf(unique), 3);
        System.out.println("the same Page type holds Strings: " + namePage.items());
        // namePage.items().add(42);   would not compile: this list holds Strings only
        System.out.println("\nDone.");
    }
}
